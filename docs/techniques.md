# Short vertical video techniques (engine rules)

Extracted from 8 reference explainer videos (technique only: no character, brand or text copied). Each rule says what to do and where it lives in the engine.

## Pace
- Change something on screen every 2 to 3 s, even inside one sentence. A long sentence becomes several beats (`beat()`), each with its own headline.
- Generate narration sentence by sentence and control the pause (0.14 s between sentences, 0.5 s between scenes). A long TTS pause kills the rhythm.
- 40 to 60 s is enough. One step per scene.

## Elements in and out
- Nothing appears static. Entrances: `rise` (up 30 px with a blur that clears), `pop` (scale 0.55 to 1 with overshoot), `slideL/slideR`. Duration 0.45 to 0.6 s.
- Overshoot (`easeOutBack`) for small items (badges, chips). `easeOutCubic` for large cards.
- Build the screen in parts, on the spoken word: `WT(sentence, "word")` returns the moment the word starts.
- Numbers count from 0 to the value (1 s, `easeOutCubic`). Bars grow. Typing at 8 characters per second with a key click.
- The cursor always moves with ease in-out and "clicks" (button shrinks 6% for 0.12 s plus a sound).

## Headline and captions
- Headline at the top per beat: a small kicker (serif italic in the lime theme, mono in neon) plus a large phrase in 2 weights. The key word is highlighted (lime-green marker in lime, a color in neon). Words enter in sequence (70 ms apart, rising with a blur).
- Captions at the bottom: 4 words at a time, the spoken word with a highlight marker. 36 px font, no heavy box.
- At most 3 headline lines, at most 10 words.

## Real evidence
- Show a real screenshot of the source (README, page) inside a rounded frame, with a marker sweeping the key sentence (0.7 s) and a pill with the URL below. This is what builds credibility.
- Tilted badges and stickers (MIT, FREE, stars) enter with `pop`, rotated 5 to 6 degrees.
- Progress counter: a "STEP 2 / 4" pill at the top of the stage and progress dots at the bottom.

## Camera and transition
- Slow 5% zoom per scene on the whole stage. Scene enter: rise 50 px with a 0.5 s fade. Exit: rise 40 px with a 0.35 s fade.
- Background glow changes color per scene (neon theme) or soft fixed light bands (lime theme).

## Sound
- Pop on every element that enters, key tick on typing, click on the button, whoosh on scene change (0.2 s early), ding on the result.
- No licensed music. The engine uses no music: only short synthesized effects.

## Mascot
- It reacts: jumps on result moments, blinks every ~3.4 s, mouth opens only on spoken words, waves at the start and the end. Always original.

## Softness (from the soft-card reference)
- Very rounded corners, large soft shadow, white card with little text, star sparkles on result moments, a small friendly mascot.

## Ending
- Close with a clear action: repo URL plus a button. Promise nothing the project does not do.

## Audio pitfalls (learned from real listeners)

Rules for the sound of the videos. All of them came from real complaints from people who listened:

1. No music pad with chord changes or rising and falling volume. It "breathes" and sounds like a wobbling hum. Either no music, or one continuous, very quiet background with no chord change.
2. No percussive beat. A pulse every half second turns into a constant thump.
3. No "pop" effect with falling pitch repeated 13 to 30 times. It sounds like a repeated wail.
4. No repeated whoosh. If used, only on scene changes and very quiet.
5. Use short fixed-pitch blips (about 40 ms), a tick or key sound on element entrance, the button click, and one soft ding only 1 to 3 times per video.
6. Effects follow the scene animation, never a fixed interval, so they do not form a rhythm.
7. Before delivery, count the effects by type (events.json). The one that repeats most is suspect number one.
8. Always ask the user to listen and confirm the sound. Measuring loudness does not replace listening.
