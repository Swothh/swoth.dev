---
title: "figurine: people, drawn from a plain object"
summary: "I wanted to describe a whole person as data and get a clean SVG back. So I built a small library that does exactly that."
publishedAt: "2026-12-07"
readingTime: "4 min read"
tags:
  - Open Source
  - TypeScript
  - React
---

![Fourteen people dressed from figurine's default wardrobe](https://cdn.jsdelivr.net/npm/@figurine/parts@0.1/assets/cast.svg)

Every few projects I end up needing people. A team page, an onboarding screen, a little crowd for an empty state. The options are always the same: stock illustrations that can't change, avatar generators that stop at the neck, or drawing everything by hand and redrawing it every time something changes.

I wanted something in between. A whole person, from the haircut down to the shoes, that I could describe in code, change in one line and render anywhere. That became [figurine](https://figurine.swoth.dev).

## A person is just an object

In figurine, a character is data. One plain object says the body, the face, the hair, what they're wearing, what's in their hands and how their arms are posed:

```ts
const anchor: CharacterSpec = {
  body: { type: "female", skin: "#eac09a" },
  face: { eyes: "female", mood: "smile", lip: "#b03a4a" },
  hair: { style: "long", color: "#6b3a22" },
  outfit: [
    { slot: "top", id: "blazer", color: "#a3202f" },
    { slot: "inner", id: "blouse", color: "#f3ede1" },
    { slot: "bottom", id: "pencilSkirt", color: "#a3202f" },
    { slot: "feet", id: "heels" },
  ],
  hands: { right: "microphone", left: "cueCards" },
  pose: {
    armRight: { shoulder: 14, elbow: -150 },
    armLeft: { shoulder: -10, elbow: 34 },
  },
};
```

That object goes in, SVG comes out. No canvas, no images, no runtime assets. Because it's just JSON, you can store it in a database, send it over an API, diff it, or generate a thousand of them from a seed.

## Layers, not pictures

Under the hood, a figure isn't one drawing. It's eighteen layers stacked in a fixed order: the hair behind the head, the legs, the bottom, the shoes, the torso, the arm that sits behind the body, the face, the hair in front, and finally the arm that reaches toward you.

Every piece of clothing is a part registered into a slot. A blazer knows how to draw itself on the torso layer, how its sleeve wraps the arm and where its cuff ends. Colors come from the spec, and the shading is calculated from the base color with one rule: the light always comes from the top left. Turn shading off and you get flat, poster-style figures from the same data.

## The arms were the hard part

Standing figures are easy. Arms that bend are not.

![The same character in five poses](https://cdn.jsdelivr.net/npm/@figurine/core@0.1/assets/poses.svg)

Each arm is a small skeleton with a shoulder and an elbow, both set in degrees. When you change the pose, the upper arm and forearm are solved again, and everything attached to them follows: the sleeve bends at the elbow, the cuff stays on the wrist, and whatever the hand is holding rotates with it. A coffee cup can be told to stay upright no matter how the arm turns, and a pose can move a layer to the top, so a microphone can come in front of the face.

## A wardrobe out of the box

The default set ships with fourteen hairstyles, eight tops, seven bottoms, five pairs of shoes, glasses, jewellery and a handful of things to hold: a phone, a book, an umbrella, a coffee. Everything takes its color from the spec.

There's also a seeded generator. The same seed always gives you the same person, byte for byte, which makes it handy for placeholder users, test fixtures or a crowd that shouldn't reshuffle on every render:

```ts
import { generateCharacter } from "@figurine/parts";

const team = Array.from({ length: 12 }, (_, i) => generateCharacter(1000 + i));
```

## React, Next.js and nothing at all

Most of the time you just want a component:

```tsx
import { Character } from "@figurine/react";
import { newsAnchorFemale } from "@figurine/parts";

export function Studio() {
  return <Character spec={newsAnchorFemale} size={240} title="News anchor" />;
}
```

Getting this to feel effortless took one more iteration than I expected. The first version asked you to register the default parts once at startup. That's fine in a plain React app, but Next.js loads modules separately for server components, server rendering and the browser, so "once" quietly turned into "three times, in three different places." Now `Character` registers the defaults itself when it loads. There's nothing to set up, in Next.js or anywhere else.

If you don't use React at all, the core works on its own: `toSvgString(compose(spec))` gives you a string you can write to a file, return from an API route or render in a worker. The core has zero dependencies.

## Sprite sheets for games

Since every pose is just numbers, animating a character is mostly a matter of listing poses. The export package lays them out as a single sprite sheet and turns it into a PNG in the browser, ready for a game engine or a canvas.

![A four-frame sprite sheet of a waving character](https://cdn.jsdelivr.net/npm/@figurine/export@0.1/assets/sprite-sheet.svg)

## Try it

figurine is four small packages: `core`, `parts`, `react` and `export`, all MIT licensed and written in TypeScript. The docs site lives at [figurine.swoth.dev](https://figurine.swoth.dev), the code is on [GitHub](https://github.com/Swothh/figurine), and getting your first character on screen takes one line:

```bash
bun add @figurine/react @figurine/parts
```

Every illustration in this post was drawn by the library itself. I'd love to see who you end up drawing.
