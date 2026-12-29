import { createHash, timingSafeEqual } from "node:crypto";

import { getRequestHeader, useSession } from "@tanstack/react-start/server";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import type { ReplyInput, VoiceExtension } from "./reply-schema";

const BUCKET = "voice-replies";
const MIN_PASSWORD_LENGTH = 12;

// Built per call: env is injected per request. The preview is an iframe, which drops Lax
// cookies, and Safari drops None cookies without `partitioned`.
function sessionConfig() {
  return {
    password: process.env["SESSION_SECRET"]!,
    name: "replies-unlock",
    maxAge: 60 * 60 * 24 * 14,
    cookie: { httpOnly: true, secure: true, sameSite: "none" as const, partitioned: true, path: "/" },
  };
}

type GateSession = { passwordHash?: string };

function sha256(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

/** Null keeps the page locked: the password is missing or too short to resist guessing. */
function passwordHash() {
  const password = process.env["REPLIES_PASSWORD"];
  return password && password.length >= MIN_PASSWORD_LENGTH ? sha256(password) : null;
}

async function isUnlocked() {
  const expected = passwordHash();
  if (!expected || !process.env["SESSION_SECRET"]) return false;
  const session = await useSession<GateSession>(sessionConfig());
  return session.data.passwordHash === expected.toString("hex");
}

async function takeAttempt(key: string, limit: number, window: string) {
  const { data, error } = await supabaseAdmin.rpc("take_sign_in_attempt", {
    _key: key,
    _limit: limit,
    _window: window,
  });
  return !error && data === true;
}

export async function unlock(password: string) {
  const expected = passwordHash();
  if (!expected || !process.env["SESSION_SECRET"]) {
    return { ok: false as const, message: "The password for this page has not been set yet." };
  }
  const address = getRequestHeader("cf-connecting-ip") ?? "none";
  const addressKey = `shared:replies:${address}`;
  const sharedKey = "shared:replies";
  if (!(await takeAttempt(addressKey, 30, "15 minutes")) || !(await takeAttempt(sharedKey, 3000, "1 hour"))) {
    return { ok: false as const, message: "Too many tries. Please wait a little and try again." };
  }
  if (!timingSafeEqual(sha256(password), expected)) {
    return { ok: false as const, message: "That password is not right." };
  }
  await supabaseAdmin.from("sign_in_attempts").delete().eq("key", addressKey);
  await supabaseAdmin.rpc("return_sign_in_attempt", { _key: sharedKey });
  const session = await useSession<GateSession>(sessionConfig());
  await session.update({ passwordHash: expected.toString("hex") });
  return { ok: true as const };
}

export async function lock() {
  if (!process.env["SESSION_SECRET"]) return;
  const session = await useSession<GateSession>(sessionConfig());
  await session.clear();
}

export async function createVoiceUpload(extension: VoiceExtension) {
  const path = `voice/${crypto.randomUUID()}.${extension}`;
  const { data, error } = await supabaseAdmin.storage.from(BUCKET).createSignedUploadUrl(path);
  if (error || !data) {
    console.error("[replies] could not prepare a voice upload", error);
    throw new Error("Could not prepare the voice upload.");
  }
  return { path, token: data.token };
}

export async function saveReply(input: ReplyInput) {
  if (input.voicePath) {
    const name = input.voicePath.slice("voice/".length);
    const { data, error } = await supabaseAdmin.storage.from(BUCKET).list("voice", { search: name, limit: 1 });
    if (error || !data?.some((f) => f.name === name)) {
      return { ok: false as const, message: "Your voice recording did not arrive. Please try sending again." };
    }
  }
  const { error } = await supabaseAdmin.from("replies").insert({
    answer_1: input.answers[0],
    answer_2: input.answers[1],
    answer_3: input.answers[2],
    letter: input.letter,
    voice_path: input.voicePath,
  });
  if (error) {
    console.error("[replies] could not save a reply", error);
    return { ok: false as const, message: "Your letter could not be sent just now. Please try again." };
  }
  return { ok: true as const };
}

export type StoredReply = {
  id: string;
  createdAt: string;
  answers: [string, string, string];
  letter: string;
  voiceUrl: string | null;
};

export async function readReplies(): Promise<
  { status: "setup" } | { status: "locked" } | { status: "open"; replies: StoredReply[] }
> {
  if (!passwordHash()) return { status: "setup" };
  if (!(await isUnlocked())) return { status: "locked" };

  const { data, error } = await supabaseAdmin
    .from("replies")
    .select("id, created_at, answer_1, answer_2, answer_3, letter, voice_path")
    .order("created_at", { ascending: false })
    .order("id")
    .limit(100);
  if (error) {
    console.error("[replies] could not read replies", error);
    throw new Error("Could not load the replies.");
  }

  const replies = await Promise.all(
    data.map(async (row): Promise<StoredReply> => {
      let voiceUrl: string | null = null;
      if (row.voice_path) {
        const signed = await supabaseAdmin.storage.from(BUCKET).createSignedUrl(row.voice_path, 60 * 60);
        voiceUrl = signed.data?.signedUrl ?? null;
      }
      return {
        id: row.id,
        createdAt: row.created_at,
        answers: [row.answer_1, row.answer_2, row.answer_3],
        letter: row.letter,
        voiceUrl,
      };
    }),
  );
  return { status: "open", replies };
}
