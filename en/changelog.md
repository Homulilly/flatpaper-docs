# Changelog

[Flatpaper - Releases](https://github.com/Homulilly/hexo-theme-flatpaper/releases/)

## v0.6.0
2026-11-12

**Design**

- **Unified hand-drawn / paper design language**: the tape, paper buttons, hand-drawn arrow links and highlighter strokes now share one implementation.
  - Links drop the wavy underline in favor of a highlighter in the theme color. Body links, the home hero quick links and `stackalbumnav` titles carry a light highlighter stroke that deepens on hover.
  - The welcome card action button, "Read more", list pagination and the previous / next links on posts now use hand-drawn arrows.
  - Top-level menus, second-level menus and the brand menu in the top-left share one strip of tape that unrolls from left to right and fits the width of the text.
  - The accent color picker and the active TOC item marker are now small tilted hand-drawn squares.

**New**

- **Reward list tags**: new `{% rewardlist %}` and `{% rewardlistfrom <data path> %}` tags, so you no longer need hand-written HTML. See [Reward List](/en/features/reward-list).
- The sidebar category card gains a "View all" link.
- Hot tags show at most 20 tags.

**Fixes**

- The home hero card no longer jumps up and down when the typewriter wraps to a new line.
- Friend link and friends circle cards no longer jump when hovered at their bottom edge.
- The stack album no longer slides in from the bottom-right after a refresh, and its bottom no longer overlaps the content below.
- Image avatars in the reward list are back in the top-right corner.
- The text selection color no longer matches the inline code background.
- The guestbook (Twikoo) only shows messages of the current page: the Twikoo 2.x SDK's `getRecentComments` stopped passing the `urls` filter to the backend, so the message wall showed the newest comments of the whole site (the comment section under posts was not affected).

**Behavior changes**

- `home_hero.typed.enable` now defaults to `false`. Sites that enabled `home_hero` without configuring `typed` need to add `typed.enable: true` to keep the typewriter effect.

## v0.5.2
2026-11-12

**Changes**

- **Home hero CTA stickers redrawn**: the 9 built-in stickers are now drawn on a canvas anchored to the card's top-left corner, so stickers can reach past the card's corners, and they sit above the dashed stitching. The white outline is gone, and the washi tape is now an SVG strip folded over the card's left edge. In dark mode the built-in stickers get slightly more saturated; custom image stickers stay as they are. [Live preview](https://hexotag.nep.me/cta)
- **Comment SDKs track major version 2**: the default jsDelivr URLs for Twikoo and Artalk are now `twikoo@2` and `artalk@2`, picking up 2.x minor updates automatically. For Twikoo this is a major version upgrade. If your backend is still on 1.x, pin the old SDK with `twikoo.cdn`, for example `https://cdn.jsdelivr.net/npm/twikoo@1.7.9/dist/twikoo.all.min.js`.

## v0.5.1
2026-10-27

**New and changed**

- **Home hero CTA button rebuilt as a CSS paper card with sticker presets**:
  - The 9 built-in WebP background images are replaced by a scrapbook paper card drawn in pure CSS plus inline SVG stickers. It fully follows dark mode and the theme accent color, and the button width now adapts to the text instead of clipping it.
  - `cta_background`: `01`–`09` map to 9 built-in "color + sticker" presets, and `random` picks one before the first screen renders. A custom image path still gives the `180×60` whole-image background button.
  - New `cta_color`: overrides the preset color (`brown` / `pink` / `orange` / `green` / `yellow` / `blue` / `violet` / `accent` or a `#hex` value).
  - New `cta_sticker`: overrides the preset sticker (`none` / `flower` / `bear` / `tulip` / `sprout` / `star` / `sparkle` / `heart` / `tape` or a custom image path).
  - Live preview and config generator: [Flatpaper Tools - CTA](https://hexotag.nep.me/cta)

**Fixes**

- **AdSense side-rail ads**: on wide screens (`≥1200px`) the width of auto ads placed directly under `<body>` is limited, and the default paper texture background is now rendered by `body::after`, so it no longer covers or pushes away AdSense side-rail ads.

## v0.5.0
2026-10-11

**New**

- **Stack Album tags**:
  - `{% stackalbum %}`: renders a group of photos as a stacked, card-deck album (HyperOS gallery style). Click the top card, or press `Enter` / `→`, to lift it and slide it to the bottom. Supports an optional size argument and orientation markers.
  - `{% stackalbumnav <data path> %}`: renders a small stack with a list of titles (read from list data under `source/_data/`). Hovering or focusing a title flips the matching cover to the top, which suits anime, book and film lists.
- **Scrapbook sticky-note Reward List**:
  - In the body of a standalone page such as About, a structured `.reward-list` HTML block renders tilted, taped sticky-note cards for your supporters, with a round avatar in the top-right corner.
  - Amount text is parsed automatically and matched to an RMB banknote-colored badge (≥100 red / ≥50 green / ≥20 tan / ≥10 blue / ≥5 purple / ≥1 olive green).
- **Typewriter effect (Typed.js)**:
  - Can be enabled to the right of the footer copyright line (`footer.typed`) and in the home hero bio slot (`home_hero.typed`).
  - Supports the Hitokoto (`hitokoto`), Yijuzhan (`yijuzhan`) and Jinrishici (`jinrishici`) APIs plus a custom `sub` sentence list that loops. If the CDN times out or is unreachable, it falls back to plain text.
- **Progressive home hero loading and a dedicated narrow-screen image**:
  - `home_hero.image_progressive` and `home_hero.image_placeholder`: Medium-style progressive loading from a blurred small image, an entry zoom and fade-in, and a zoom-and-fade scroll exit for the background layer.
  - `home_hero.mobile_image`: besides `true` / `false`, accepts an image path used as a dedicated background on narrow screens (`≤760px`).
- **Reveal on scroll for home modules**:
  - The featured carousel, section titles, post cards and sidebar cards float up and fade in one by one as they enter the viewport, with post cards staggered by index. Without JS, or with reduced motion, they simply show.
- **Icon-only footer links and credit placement**:
  - `footer.links` entries accept `icons` / `icon` / `iconSize`, `title` and `aria-label`, so you can render icon-only links such as Creative Commons license icons.
  - `footer.powered.row` sets which row holds the theme credit (`first` appends it to the first row / `last` to the last row / `own` gives it its own row).

## v0.4.0
2026-07-05

**New**

- **Guestbook page**:
  Renders the page's comments as a "message wall" of colorful sticky notes.
  - Note and tape colors and the tilt angle are derived deterministically from the message ID.
  - Text and images/emoji are extracted automatically from Twikoo (HTML) or Artalk (Markdown/HTML).
  - Random order by default, with a latest-first mode (which uses a grid layout).
  - `page_size` limits how many notes load per batch, with a button to load more.
  - Only top-level messages are shown (up to 100), and Markdown body text can be rendered above the wall as an opening.
  *(Note: Twikoo or Artalk must be enabled in the theme config.)*

## v0.3.6
2026-07-03

**New**

- Added a `package.json` file for standard npm package management.

**Improvements**

- **Performance and refactoring**:
  - Code block event handling now uses event delegation for click/double-click copy and line highlighting, which speeds up long blocks and lowers memory use.
  - The random posts card caches its data request and parsing (`randomPostsCache`) to avoid repeated requests and rendering.
- **Details**:
  - Switching dark mode now also updates the `content` of the `theme-color` meta tag.
  - Improved table line wrapping and added a minimum column width.
  - The TOC no longer shows an overflow scrollbar on hover.

**Fixes**

- Fixed Markdown table alignment not taking effect.
- Fixed an icon name: the `wechat` icon is renamed to `weixin`.

## v0.3.5
2026-07-02

**New**

- The Hero Image CTA button style is adjusted and supports a custom background image.
- Social links show a tooltip on hover.
- The Hero Image can be configured to show or hide its background image on narrow screens.
  It is on by default; to disable it, set
  ```yaml
  home_hero:
    mobile_image: false
  ```

**Fixes**

- Fixed the descenders of p, j, g, q and y being clipped in the Hero CTA.
- Fixed `hero_links` visibility when the Hero has an image but the narrow-screen image is turned off.


## v0.3.4
2026-06-27

**New:**
 - The theme bundles all Lucide icons and Font Awesome 6 Free icons
 - Only the icons in use are picked at build time

Write a plain icon name for Lucide, and `fa-<type>:<name>` for Font Awesome 6.

## v0.3.3
2026-06-26

**New**:

Set it in the page's front-matter; leave it out to turn it off
```yaml
top_img:   # path or url
```

**Fixes**
Fixed the post top image styles in mobile browsers.


## v0.3.2
2026-06-26
**New**
- Simple background effects can be configured
- Added a setting for the post page top image

**Changes**

- Rebuilt the **Tabs Block** styles
- Rebuilt the **Footer** link settings, making footer links easier to set up

::: warning Breaking change
: `footer.right` is no longer parsed; use the `footer.powered` and `footer.links` fields instead.

> No impact if you never added links to the footer.
:::

## v0.3.1
2026-06-24

**New: Friends Circle**

The friends circle is built on [Friend-Circle-Lite](https://github.com/willow-god/Friend-Circle-Lite).

- Generates the `friend.json` that Friend-Circle-Lite needs, and renders the friends circle page from the `all.json` it produces.

Create a page with Hexo, for example `source/fcircle/index.md`
```yaml
---
title: Friends Circle
type: friends-feed
comments: false
fcl_all_json: https://raw.githubusercontent.com/<Name>/<Repo>/refs/heads/page/all.json
page_size: 20
source_label:
---
```

- `title`: the page title, anything you like
- `type`: the page type, always `friends-feed`
- `comments`: whether comments are on; `true` turns them on, `false` (default) turns them off
- `fcl_all_json`: the URL of FCL's `all.json`, `https://raw.githubusercontent.com/<Name>/<Repo>/refs/heads/page/all.json`
- `page_size`: how many posts the first page shows
- `source_label`: the text of the source link; leave empty to hide the source

**Improvements**
- Improved the home Hero Image styles and removed a duplicated shadow overlay
- Adjusted the friend links page styles

## v0.3.0
*2026.06.24*

**New: Google Fonts support**

Added Google Fonts support, with separate body and mono (code) fonts, text subsetting (`text=`) and CDN loading.

## v0.2.3
*2026.06.23*

**Home hero style adjustments**
- Rebuilt the social link styles
- Navigation links can be configured
- Adjusted the quick-access button style; the dialog now closes after the visit
- Adjusted the background without an image: removed the gradient and radial-gradient decorations

## v0.2.1
*2026.06.22*

**New: GA4**
- Supports Google Analytics GA4

Off by default; enable it in the theme config
```yaml
google_analytics:
  enable: true
  measurement_id:  G-XXXXXXXXXX
```

## v0.2.0 
*2026.06.22*

**Major visual system overhaul**

The main style moves from dashed borders to paper and tape, covering card paper shadows, tape placement, friend link hover, tag tape, tabs, tables, image corner radius, dark mode contrast and more.

- New home Hero
- New custom 404 page support
- Replaced the fallback cover image
- New switch for accent-colored bold text in posts
- New purple theme color
- New friend links style option
- New social icon button style option
- Docs: added hero, 404, config compatibility principles, the language switch example, and notes on `home-hero.ejs` and the `home_hero` i18n in `layout/development`.

## v0.1.0
*2026.06.22*

The first GitHub Release. The core features were complete and had been in regular use for a month.

**Features**

- Artalk and Twikoo comment systems
- Quick setup for Google AdSense auto ads
- Umami analytics
- Friend links page

The original dashed-border style is kept on the [style/dashed](https://github.com/Homulilly/hexo-theme-flatpaper/tree/style/dashed) branch.

## v0.0.0
*2026.05.16*

Hexo Theme Flatpaper init commit.
