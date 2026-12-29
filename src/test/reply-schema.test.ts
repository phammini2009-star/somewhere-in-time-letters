import { describe, expect, it } from "vitest";

import { formatTime, hasSomethingToSend, replySchema } from "@/lib/reply-schema";

const voicePath = "voice/3f2b1c4d-0a1b-4c2d-8e3f-1a2b3c4d5e6f.webm";

describe("sending a reply", () => {
  it("refuses a reply with nothing in it", () => {
    expect(hasSomethingToSend({ answers: ["", "  ", ""], letter: " ", hasVoice: false })).toBe(false);
    expect(replySchema.safeParse({ answers: ["", " ", ""], letter: "", voicePath: null }).success).toBe(false);
  });

  it("accepts a single answer, a letter, or a voice recording on its own", () => {
    expect(hasSomethingToSend({ answers: ["", "một chút", ""], letter: "", hasVoice: false })).toBe(true);
    expect(hasSomethingToSend({ answers: ["", "", ""], letter: "hello", hasVoice: false })).toBe(true);
    expect(hasSomethingToSend({ answers: ["", "", ""], letter: "", hasVoice: true })).toBe(true);
    expect(replySchema.safeParse({ answers: ["", "", ""], letter: "", voicePath }).success).toBe(true);
  });

  it("only accepts voice paths the server handed out", () => {
    const bad = { answers: ["a", "", ""], letter: "", voicePath: "../other/file.webm" };
    expect(replySchema.safeParse(bad).success).toBe(false);
  });

  it("formats playback time as minutes and seconds", () => {
    expect(formatTime(0)).toBe("0:00");
    expect(formatTime(154.6)).toBe("2:34");
    expect(formatTime(Number.POSITIVE_INFINITY)).toBe("0:00");
  });
});
