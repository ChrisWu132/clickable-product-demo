# Clickable product demo for your landing page, with no monthly fee

Visitors click through your product before they sign up. One script, one file of steps, on your own page.

**[Try the live demo](https://chriswu132.github.io/clickable-product-demo/)**, nothing to install.

- **What it is:** an interactive product demo player in plain JavaScript. It plays by itself until a visitor takes over. An alternative to Storylane, Arcade and Supademo if you build your site with code or a coding agent.
- **Free here, open source (MIT):** the player, for as many demos as you like, and one sample. It shows a small "Made with Click Demo" link.
- **Install:** copy `clickdemo.js` and a demo file next to your page, then add three script tags. No build step, no account.
- **Paid, $29 once:** no link, MP4 and GIF made from the same demo file, a check that presses every step at computer and phone widths, and two more samples (phone app, support inbox).
- **Where:** https://anvolworks.com/kits/click-demo/?ref=github-clickable-product-demo&from=github

![The sample demo playing by itself: a new invoice is filled in and sent](docs/demo.gif)

This is the sample in this repository, recorded in a browser.

## Try it

```bash
git clone https://github.com/ChrisWu132/clickable-product-demo.git
```

Open `clickable-product-demo/invoices.html` in a browser. Press what is ringed, or just watch.

## Put it on your page

1. Copy `clickdemo.js` next to your page.
2. Copy `invoices.js` to `demo.js` and change the words, the screens and the link at the end.
3. Add this where the demo should be:

```html
<div id="demo"><img src="screenshot.png" alt="What the product looks like"></div>
<script src="clickdemo.js"></script>
<script src="demo.js"></script>
<script>ClickDemo("#demo", invoiceDemo)</script>
```

What is inside the `div` stays visible if the script does not load.

**With Claude Code, Codex or Cursor**, put the files in your project and say:

> Read CLICKDEMO.md and add a demo of my app to the landing page.

[CLICKDEMO.md](CLICKDEMO.md) has the whole format, React and Next.js code, and the rules for screens.

## What a demo file looks like

```js
globalThis.myDemo = {
  url: "app.yourproduct.com",
  accent: "#22664f",
  screens: {
    list: `<button data-tap="new">New invoice</button>`,
    done: `<p>Invoice sent</p>`,
  },
  steps: [
    { screen: "list", tap: "new", say: "Bill a client." },
    { screen: "done", say: "Sent.", cta: { label: "Start free", href: "/signup" } },
  ],
};
```

The screens are HTML, so the text stays sharp and the layout rearranges on a phone. A screenshot with a press area on top works too.

<img src="docs/phone.png" width="300" alt="The same demo on a phone 390 pixels wide">

## Which one should you use?

| | This | [Clicktour](https://github.com/Mohammed-H-Faruki/clicktour) | [Supademo](https://supademo.com/pricing) |
|---|---|---|---|
| Price | $0, open source (MIT), or $29 once | $0, open source (MIT) | $0, or $50 a month for one creator ($38 if you pay for a year) |
| How you make a demo | You or your coding agent write the screens in HTML | A Chrome extension records your clicks | You record your app |
| Mark on the demo | A link on the free one, none for $29 | None | A watermark on the free plan |
| On your page | A script in the page. It rearranges on a phone | One HTML file, in a frame | Embedded from Supademo |
| Video | MP4 and GIF, for $29 | MP4, free, recorded in the browser | MP4 on the free plan, with a watermark |

Read on Supademo's price page and Clicktour's readme on December 28, 2026. We make this one, so weigh that.

- **You want to record, not write:** use Clicktour or Supademo.
- **You want a tour on top of your real, running app:** use [driver.js](https://github.com/kamranahmedse/driver.js).
- **You want the demo to look like your own page and work on a phone:** use this.

## Good to know

- About 7 KB compressed, no dependencies, no network requests, no iframe.
- It works from the keyboard, and stops moving for people who ask for less motion.
- It sends a `clickdemo` event at each step, so your own analytics can count how far visitors get. There is no dashboard.
- There is no recorder and no visual editor.

## License

MIT, see [LICENSE.txt](LICENSE.txt). It covers everything in this repository: use it, change it, ship it in commercial work. Please leave the "Made with Click Demo" link in place, because it is what pays for the free player. That is a request, not a condition.

The $29 files (the player without the link, the video export, the check and two more samples) are not in this repository and are not MIT.

Made by Anvol, Inc. Questions: open an issue, or chris@anvol.dev.
