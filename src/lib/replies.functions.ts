import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { replySchema, VOICE_EXTENSIONS } from "./reply-schema";
import { createVoiceUpload, lock, readReplies, saveReply, unlock } from "./replies.server";

/** Hands the recipient a one-time place to upload a voice recording. */
export const prepareVoiceUpload = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ extension: z.enum(VOICE_EXTENSIONS) }).parse(d))
  .handler(async ({ data }) => createVoiceUpload(data.extension));

/** Saves the recipient's reply. Open to anyone who holds the link; nothing is ever returned. */
export const sendReply = createServerFn({ method: "POST" })
  .inputValidator((d) => replySchema.parse(d))
  .handler(async ({ data }) => saveReply(data));

export const unlockReplies = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ password: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => unlock(data.password));

export const lockReplies = createServerFn({ method: "POST" }).handler(async () => {
  await lock();
  return { ok: true as const };
});

/** Gated on the unlock session: replies only leave the server after the password. */
export const getReplies = createServerFn({ method: "GET" }).handler(async () => readReplies());
