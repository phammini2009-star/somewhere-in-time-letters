/**
 * Everything Ha writes lives here. Replace the bracketed placeholders with the real
 * words, and point the `src` fields at the real video, voice recording and photographs.
 */

import memory01 from "@/assets/memory-01.png.asset.json";
import memory02 from "@/assets/memory-02.png.asset.json";
import memory03 from "@/assets/memory-03.png.asset.json";
import memory04 from "@/assets/memory-04.png.asset.json";

type Memory = {
  src: string | null;
  alt: string;
  caption: string;
  date: string;
  note: string;
  /** Use "landscape" for wide photographs so less of them is cropped. */
  shape?: "portrait" | "landscape";
  /** Which part of the photograph stays in view, e.g. "62% 50%". */
  focus?: string;
};

export const letter = {
  year: "2026",
  from: "Ha",
  recipient: "you",

  intro: {
    /** Ha's introduction video. Leave null to show the placeholder frame. */
    videoSrc: null as string | null,
    videoPoster: null as string | null,
    /** Length shown while there is no real video, in seconds. */
    placeholderDuration: 48,
  },

  memories: [
    {
      src: memory01.url,
      shape: "landscape",
      focus: "70% 50%",
      alt: "Two characters sitting together on a flower swing in a lilac hall",
      caption: "[ Caption for the first photograph ]",
      date: "-- / -- / 2026",
      note: "[ A small note about this moment — where it was, and why it stayed with me. ]",
    },
    {
      src: memory02.url,
      shape: "landscape",
      focus: "62% 50%",
      alt: "Two characters standing side by side above the sea at night",
      caption: "[ Caption for the second photograph ]",
      date: "-- / -- / 2026",
      note: "[ A small note about this moment — something I never said out loud. ]",
    },
    {
      src: memory03.url,
      focus: "92% 50%",
      alt: "Two characters in white standing close together in a sunny meadow",
      caption: "[ Caption for the third photograph ]",
      date: "-- / -- / 2026",
      note: "[ A small note about this moment — the little detail I still remember. ]",
    },
    {
      src: memory04.url,
      shape: "landscape",
      focus: "0% 50%",
      alt: "A call history showing hours-long calls, day after day",
      caption: "[ Caption for the fourth photograph ]",
      date: "-- / -- / 2026",
      note: "[ A small note about this moment — what I would like to keep from it. ]",
    },
  ] as Memory[],

  voice: {
    /** Ha's voice letter. Leave null to show the placeholder player. */
    audioSrc: null as string | null,
    placeholderDuration: 154,
    greeting: "Dear you,",
    opening: "Hiii, chào anh ạ! Em là bé Hà dễ thương nì, hihi.",
    paragraphs: [
      "[ First paragraph of the letter — how this year began, and where you came into it. ]",
      "[ Second paragraph — the things I noticed, and the things I am thankful for. ]",
      "[ Third paragraph — what I hope for, before the year ends. ]",
    ],
    /** `typed` lines use the typewriter face; `highlight` lines get a soft background. */
    transcript: [
      { time: "0:00", text: "Hiii, chào anh ạ! Em là bé Hà dễ thương nì, hihi.", style: "plain" },
      { time: "0:12", text: "[ Transcript — the first thing I say. ]", style: "typed" },
      { time: "0:34", text: "[ Transcript — the part I most want you to hear. ]", style: "highlight" },
      { time: "1:05", text: "[ Transcript — a small story in between. ]", style: "plain" },
      { time: "1:40", text: "[ Transcript — one more sentence that matters. ]", style: "highlight" },
      { time: "2:18", text: "[ Transcript — how I say goodbye. ]", style: "typed" },
    ] as { time: string; text: string; style: "plain" | "typed" | "highlight" }[],
  },

  questions: [
    "Anh cảm thấy em là một người như thế nào?",
    "Có điều gì ở em mà anh nghĩ em nên thay đổi không?",
    "Anh muốn nhắn nhủ điều gì với em trước năm mới?",
  ] as const,

  closing: [
    "Thank you for being here.",
    "Thank you for being a part of my year.",
    "Some moments stay with us, even after time passes.",
  ],
};
