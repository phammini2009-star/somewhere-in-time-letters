# Somewhere In Time Letters

PROJECT: SOMEWHERE IN TIME

A Personal Digital Letter | 2026

Create a complete, high-fidelity, multi-page interactive website design called “SOMEWHERE IN TIME”.

This is a personal digital letter created by a girl named Ha for someone who has been an important part of her year. The website is a private space where she can introduce herself, share memories, express her feelings through video and voice recordings, and invite the recipient to write back.

The experience should feel like opening a personal diary, watching a short cinematic film, and reading a letter that someone has carefully prepared for you.

Do not create a generic portfolio, business landing page, online store, or corporate website.

⸻

01. CREATIVE DIRECTION

Main concept: Dreamy Astronomy × Personal Diary × Cinematic Storytelling × Vintage Film.

Core emotion:

- Nostalgic
- Intimate
- Warm
- Dreamy
- Reflective
- Personal
- Quietly emotional


The website should communicate the feeling of looking back at memories, appreciating a connection, and preserving a moment in time.

Creative tagline:

“Some people become a part of our stories, even without knowing it.”

Visual inspiration:

- The night sky and astronomy.
- Stars, constellations, moon phases and planetary orbits.
- Old film photographs and analog cameras.
- Vintage letters, envelopes and diary pages.
- Personal notes and typewritten messages.
- Cinematic movie title sequences.
- Soft light leaks and subtle film grain.


Use astronomy as a visual metaphor for memories, distance, time and human connection.

Avoid childish illustrations, excessive romantic decorations, overly cute elements and generic AI-generated website aesthetics.

⸻

02. COLOR SYSTEM

Use a warm, muted and cinematic palette.

Primary colors:

- Warm Cream: #F2EBDD
- Soft Taupe: #B8A994
- Warm Brown: #55483D
- Muted Blue: #71879A
- Midnight Blue: #263849
- Starlight: #D9C9AA


Color distribution:

- 55% Warm Cream
- 20% Midnight Blue
- 15% Warm Brown
- 10% Muted Blue and Starlight


Usage:

- Cream for letter pages and reading sections.
- Midnight Blue for introduction and closing scenes.
- Brown for typography and primary buttons.
- Muted Blue for secondary decorative elements.
- Starlight for stars, small highlights and important details.


Maintain strong contrast between text and background. Do not use pale, low-contrast text for important information.

⸻

03. TYPOGRAPHY

Use three complementary typefaces:

Space Grotesk

- Main headings.
- Large editorial titles.
- Section titles.


DM Sans

- Body text.
- Navigation.
- Buttons.
- Form labels and descriptions.


Special Elite

- Typewriter-style letter content.
- Personal notes.
- Quotes.
- Timestamps and small captions.


Typography should feel editorial, modern and personal.

Use different font sizes and weights to create a clear visual hierarchy.

⸻

04. WEBSITE STRUCTURE

Create 6 main sections with a connected storytelling flow.

SCREEN 01 — INTRODUCTION

“Hello, it’s me.”

Purpose: Introduce the creator before the recipient opens the letter.

Visual direction:

- Full-screen Midnight Blue background.
- A cinematic starry night sky.
- Small glowing stars with subtle movement.
- A large elegant title positioned near the center.
- A thin constellation line as a decorative detail.
- A small timestamp: “A little memory from 2026”.
- A video frame with a vintage film border.


Content:
Main heading: “Hello, it’s me.”

Supporting text:
“Before you read this, let me tell you a little story.”

Video placeholder:
A personal introduction video from Ha.

Small caption:
“Press play and take your time.”

Button:
“Continue”

Design details:

- Add a subtle film grain texture.
- Add a small moon illustration.
- Use cinematic spacing and typography.
- The video frame should be the main visual focus.
- Add a soft fade-in effect when the page loads.


SCREEN 02 — OPEN THE LETTER

“Before the year ends…”

Purpose: Create the feeling of receiving a real personal letter.

Visual direction:

- Warm Cream background.
- Minimal editorial composition.
- A large envelope illustration in the center.
- Vintage postage stamp and delicate paper texture.
- Recipient’s name displayed on the envelope.
- Small decorative stars and handwritten notes.


Content:
Heading:
“Before the year ends…”

Subtitle:
“There is something I want to tell you.”

Envelope:
“Dear you,”

Small text:
“A letter written just for you.”

Button:
“Open my letter”

Interaction:

- When the recipient clicks the button, the envelope opens.
- A letter appears from inside the envelope.
- Transition smoothly into the next screen.
- Use a slow page-opening animation.


SCREEN 03 — A FEW THINGS I WANT TO KEEP

“Little memories, lasting moments.”

Purpose: Share memories and meaningful moments before the main voice letter.

Visual direction:

- Cream paper background.
- A vintage film contact sheet layout.
- Polaroid-style image frames.
- Small handwritten notes.
- Thin editorial dividers.
- Film timestamps and subtle photo grain.


Content:
Create a photo gallery with 3–5 image placeholders.

Each image should have:

- A short caption.
- An optional date.
- A small personal note.


Add an introductory paragraph:
“Some moments may seem ordinary, but they become special when I look back at them.”

Add a closing quote:
“Maybe memories are just little pieces of time we choose to keep.”

Button:
“Continue reading”

Do not invent real memories or personal facts. Use editable placeholders for photographs, dates and captions.

SCREEN 04 — VOICE LETTER

“Dear anh,”

Purpose: Present the main personal letter through voice and written text.

Visual direction:

- Warm Cream background.
- Elegant letter-paper layout.
- Editorial typography.
- A subtle star map or constellation illustration.
- A vertical reading layout with comfortable spacing.


Content:
Greeting:
“Dear anh,”

Opening text:
“Hiii, chào anh ạ! Em là bé Hà dễ thương nì, hihi.”

Main content:
Create editable text placeholders for the personal letter.

Audio player:

- Play and pause buttons.
- Audio progress bar.
- Waveform visualization.
- Current time and total duration.
- Small audio cover illustration.
- A label: “A little voice from me.”


Transcript:

- Display the written transcript below the audio player.
- Use typewriter-style typography for selected sentences.
- Allow the transcript section to expand and collapse.
- Highlight important sentences with a subtle background.


import { useRef, useState } from "react";

export default function VoicePlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleAudio = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="voice-player">
      <audio
        ref={audioRef}
        src="/letter-voice.mp3"
        onEnded={() => setPlaying(false)}
      />

      <button onClick={toggleAudio}>
        {playing ? "Ⅱ Pause" : "▶ Play my voice"}
      </button>

      <p>
        A little message, in my own voice.
      </p>
    </div>

Button:
“It’s your turn”

SCREEN 05 — YOUR TURN

“Now, it’s your turn.”

Purpose: Invite the recipient to respond honestly and comfortably.

Visual direction:

- Warm Cream background.
- Minimal form design inspired by personal journal pages.
- Separate question cards.
- Soft borders and subtle shadows.
- Small handwritten-style instructions.


Introduction:
“I would love to hear your thoughts. Take your time. There is no right or wrong answer.”

Create three separate question sections:

Question 01:
“Anh cảm thấy em là một người như thế nào?”

Question 02:
“Có điều gì ở em mà anh nghĩ em nên thay đổi không?”

Question 03:
“Anh muốn nhắn nhủ điều gì với em trước năm mới?”

Response options:

- A text area for each question.
- An optional general letter field.
- A voice recording section.
- An audio upload placeholder.
- A recording button with microphone icon.
- A playback preview for recorded audio.


Submission:
Button:
“Send your letter”

After submission:
Display a gentle confirmation message:

“Your words have found their way to me. Thank you for taking the time to write back.”

Important:
Design the voice recording and submission interface as functional UI components, but keep them as placeholders if actual recording and data storage are not available in the design tool.

SCREEN 06 — CLOSING

“Until We Meet Again.”

Purpose: End the experience with a quiet and memorable emotional moment.

Visual direction:

- Full-screen Midnight Blue background.
- A cinematic night sky.
- A large moon with subtle glow.
- A constellation pattern.
- A few slowly moving stars.
- One shooting star.
- Minimal centered typography.


Text sequence:

“Thank you for being here.”

“Thank you for being a part of my year.”

“Some moments stay with us, even after time passes.”

Final message:

“Until we meet again.”

Signature:

“With love, Ha ♡”

Footer:

“SOMEWHERE IN TIME · 2026”

Do not add a navigation menu or unnecessary buttons to the final screen.

The closing should feel like the final scene of a quiet movie.

⸻

05. INTERACTION AND ANIMATION

Create a connected prototype with these interactions:

1. Introduction video: Play and pause interface.
2. Continue button: Navigate to the envelope screen.
3. Envelope: Opening animation.
4. Envelope transition: Navigate to the memory gallery.
5. Memory gallery: Scroll through photographs and captions.
6. Continue reading: Navigate to the voice letter.
7. Audio player: Play, pause and progress interface.
8. Transcript: Expand and collapse.
9. It’s your turn: Navigate to the response form.
10. Response form: Text input and voice recording interface.
11. Submit button: Show a submission confirmation state.
12. Closing: Sequentially reveal the final messages.


Animation direction:

- Page fade-in: approximately 0.8 seconds.
- Page transitions: approximately 1 second.
- Envelope opening: approximately 1.5 seconds.
- Text reveal: approximately 1–1.5 seconds.
- Button hover: approximately 0.2 seconds.
- Stars: very slow movement.
- Shooting star: occasional subtle animation.


Avoid excessive animations. Keep the experience calm and cinematic.

⸻

06. LAYOUT AND RESPONSIVE DESIGN

Create both mobile and desktop versions.

Mobile:

- Frame size: 390 × 844 px.
- Side padding: 24 px.
- Single-column layout.
- Comfortable reading width.
- Buttons approximately 48–52 px high.
- Large enough touch targets.


Desktop:

- Frame size: 1440 × 900 px.
- Main content max-width: approximately 720–900 px.
- Use balanced whitespace.
- Use editorial compositions and layered image layouts.
- Avoid stretching text across the entire screen.


All screens should have consistent spacing, alignment and visual hierarchy.

⸻

07. COMPONENTS AND DESIGN SYSTEM

Create reusable components for:

- Primary and secondary buttons.
- Audio player.
- Video frame.
- Envelope illustration.
- Polaroid photo frame.
- Memory card.
- Question card.
- Text input and textarea.
- Voice recording interface.
- Confirmation message.
- Decorative star and constellation elements.
- Section headings and captions.


Organize the Figma file into these pages:

00 — COVER
01 — DESIGN SYSTEM
02 — COMPONENTS
03 — MOBILE DESIGN
04 — DESKTOP DESIGN
05 — PROTOTYPE

Use clear layer names and organize each screen into logical groups.

⸻

08. FINAL DESIGN QUALITY

The final result should look like a professionally art-directed personal storytelling website.

Prioritize:

- Emotional storytelling.
- Consistent visual identity.
- Beautiful typography.
- Strong contrast and readability.
- Thoughtful use of whitespace.
- Detailed but restrained visual decoration.
- Smooth navigation.
- Responsive layouts.
- A cohesive experience from the first screen to the last.


The website should make the recipient feel that they are not simply browsing a website, but entering a small world created especially for them.

Final creative direction:
A letter, a memory, a voice, and a moment in time.

SOMEWHERE IN TIME.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://somewhere-in-time-letters.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b011e4ae-5a36-55da-a026-ad80f1c04e17).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
