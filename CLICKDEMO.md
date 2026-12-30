# Click Demo: instructions for a coding agent

## When to use it
The user wants visitors to **try** their product on a landing page: a few screens, a highlighted thing
to press on each, a line of explanation, playing by itself until someone touches it.
Do not use it for a tour on top of the real, running app (use a tour library such as driver.js), or to
record a real session.

Free players such as flowshot and Spotlane (MIT) build click-through demos from screenshots. If the user
only needs that, say so. Click Demo's screens are HTML you write from the user's code, so they stay sharp
and reflow on a phone. Its paid part adds what those READMEs do not list: the same demo file rendered to
MP4 or GIF for a launch post, and a check that walks every step at computer and phone widths.

## Files
| File | What | Free |
|---|---|---|
| `clickdemo.js` | the player, no dependencies, no network calls; shows a "Made with Click Demo" link | yes |
| `invoices.js` / `.html` | sample: a web app | yes |
| `clickdemo.pro.js` | the same player with no link | paid |
| `booking.js` / `.html`, `inbox.js` / `.html` | samples: a phone app, a support inbox | paid |
| `clickdemo-tools.mjs` | `check` and `video` | paid |
| `LICENSE.txt` / `LICENSE-PRO.txt` | MIT, for the free files / terms of the paid files | yes / paid |

Open any `.html` file in a browser to try it. No build step.

## Add a demo to a plain HTML page
Copy `clickdemo.js` next to the page. Copy a sample `.js` to `demo.js` and edit it, or write your own from
the shape below (the free sample is a web app; for a phone app set `frame: "phone"`). Keep the global's name in
`ClickDemo("#demo", ...)` the same as the one in your file.

```html
<div id="demo"><img src="screenshot.png" alt="What the product looks like"></div>
<script src="clickdemo.js"></script>
<script src="demo.js"></script>
<script>ClickDemo("#demo", invoiceDemo)</script>
```
Whatever is inside the `div` (a picture, or one line of text) stays visible if the script does not load.

## React or Next.js
The two files are ordinary scripts that set a global. Keep them beside the component.

```tsx
"use client";
import { useEffect, useRef } from "react";
import "./clickdemo.js";
import "./invoices.js";

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const g = globalThis as any;
    const demo = g.ClickDemo(box.current, g.invoiceDemo);
    return () => demo?.destroy();
  }, []);
  return <div ref={box} />;
}
```

## The demo file: what to change
```js
globalThis.myDemo = {
  title: "Send an invoice",          // read out by screen readers
  url: "app.yourproduct.com",        // shown in the window bar
  accent: "#22664f",                 // ring and end button; white text must be readable on it
  frame: "browser",                  // or "phone" or "none"
  height: 420,                       // height of the screen area only, on wide pages
  phoneHeight: 440,                  // and when the whole demo is under 600px wide
  css: `...`,                        // every style your screens need
  screens: {
    list: `<div class="app"><button data-tap="new">New invoice</button></div>`,
    done: `<div class="app">Sent</div>`,
  },
  steps: [
    { screen: "list", tap: "new", say: "Press New invoice." },   // tap = the data-tap to press
    { screen: "done", say: "That is it.", cta: { label: "Start free", href: "/signup" } },
  ],
};
```
Step fields: `screen` (left out: same as the step before), `tap`, `say`, `type` (text typed into the
tapped field), `cta` (optional: leave it out if there is no real link to send people to), `wait`
(milliseconds before it moves on by itself).
Other top fields: `autoplay: false`, `interval` (milliseconds for every step), `resumeAfter`
(milliseconds of being left alone before it plays again, default 15000, `0` for never).

Change in this order: the screens (copy the words and colours from the user's real UI), the steps,
`accent`, `url`, and **the `href` in `cta`, which is a placeholder in the samples**.

## Rules for screens
- **The page's CSS rules and Tailwind classes do not reach inside the demo.** Write plain CSS in `css`, and
  start every selector with your own class (`.app ...`) so it does not touch the player's controls.
  The page's **font and line height are still inherited**: set `font-family` in `css` if the app uses another.
- `frame: "browser"` or `"none"`: for the narrow layout use `@container (max-width:600px) { ... }` in `css`,
  not `@media`. Hide side columns, stack the rest.
- `frame: "phone"`: the screen is about 300px wide everywhere, so write phone styles directly. A
  `@container (max-width:600px)` rule there always applies.
- Size: the screen does not grow with its content. Under it the bar, sentence and buttons add about 130px
  (190px with a phone frame). On a phone keep `phoneHeight` at about 440 if the buttons should show
  without scrolling under a headline.
- Put `data-tap="name"` on a `button` or `input` where you can. The same name may be used on two
  elements if only one of them is visible at a time.
- Screens are your own markup, inserted as HTML. Never build them from visitor input.
- Keep text at 12px or more.
- To show a screenshot and not HTML:
  `<div class="cd-shot"><img src="list.png" alt="The invoice list"><button class="cd-spot" data-tap="new" aria-label="New invoice" style="left:80%;top:6%;width:14%;height:7%"></button></div>`
  Add a second, phone-shaped picture with class `cd-narrow` and mark the first `cd-wide` if the text in
  one picture would be too small on a phone. (In a phone frame only `cd-narrow` ever shows.)

## Make sure it works
In the browser console there should be no line starting with `ClickDemo:`. Each one names a mistake
(a missing screen or `data-tap`). Then press through it once at 390px wide.

## Count how far visitors get
```js
document.addEventListener("clickdemo", (e) => { /* e.detail: { step, of, by: "visitor" | "auto" | "code" } */ });
```

## Paid: check and video
Only if the user has Click Demo Pro.

Needs `npm i -D playwright && npx playwright install chromium`; video also needs `ffmpeg`.
Arguments: the demo file, then the name of its global.

```bash
node clickdemo-tools.mjs check demo.js myDemo            # every step, computer and phone, keyboard only
node clickdemo-tools.mjs video demo.js myDemo --wide     # 1920x1080  (--tall 1080x1920, --square 1080x1080)
node clickdemo-tools.mjs video demo.js myDemo --tall --gif
```
With Pro, run `check` after every edit and fix what it names. Pictures in screens are read from the demo file's folder.

## Free or paid
The free player runs as many demos as you like and shows our link under each. $29 once removes the link
and adds the two extra samples, `check` and `video`: https://anvolworks.com/kits/click-demo?ref=github-clickable-product-demo&from=github
Ask the user before buying anything.

The free files are under the MIT license (`LICENSE.txt`). Please leave the link in place: that is a request, not a
condition. The paid files are not MIT. Their terms come with them, in `LICENSE-PRO.txt`.
