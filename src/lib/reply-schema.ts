import { z } from "zod";

export const MAX_ANSWER_LENGTH = 4000;
export const MAX_LETTER_LENGTH = 8000;
export const MAX_VOICE_BYTES = 20 * 1024 * 1024;

export const VOICE_EXTENSIONS = ["webm", "mp4", "m4a", "mp3", "ogg", "wav", "aac"] as const;
export type VoiceExtension = (typeof VOICE_EXTENSIONS)[number];

/** Path of a voice recording inside the private bucket, as the server hands it out. */
export const voicePathPattern =
  /^voice\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(webm|mp4|m4a|mp3|ogg|wav|aac)$/;

const answer = z.string().trim().max(MAX_ANSWER_LENGTH, "That answer is a little too long.");

export const replySchema = z
  .object({
    answers: z.tuple([answer, answer, answer]),
    letter: z.string().trim().max(MAX_LETTER_LENGTH, "That letter is a little too long."),
    voicePath: z.string().regex(voicePathPattern).nullable(),
  })
  .refine((r) => r.answers.some((a) => a.length > 0) || r.letter.length > 0 || r.voicePath !== null, {
    message: "Write a few words or record your voice before sending.",
  });

export type ReplyInput = z.infer<typeof replySchema>;

/** A reply can be sent once it holds at least one answer, a letter, or a voice recording. */
export function hasSomethingToSend(input: {
  answers: readonly string[];
  letter: string;
  hasVoice: boolean;
}): boolean {
  return input.hasVoice || input.letter.trim().length > 0 || input.answers.some((a) => a.trim().length > 0);
}

export function voiceExtensionFor(mimeType: string, fileName?: string): VoiceExtension {
  const fromName = fileName?.split(".").pop()?.toLowerCase();
  const known = VOICE_EXTENSIONS.find((e) => e === fromName);
  if (known) return known;
  if (mimeType.includes("mp4")) return "mp4";
  if (mimeType.includes("mpeg")) return "mp3";
  if (mimeType.includes("ogg")) return "ogg";
  if (mimeType.includes("wav")) return "wav";
  if (mimeType.includes("aac")) return "aac";
  return "webm";
}

export function formatTime(seconds: number): string {
  const s = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
