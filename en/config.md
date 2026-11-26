# Configuration

This chapter walks through the basic and UI options in FlatPaper's `_config.yml` (or your site override file `_config.flatpaper.yml`).

For comments, analytics, custom injection and other advanced features, see the **Setup** section in the sidebar.

::: tip English config template
The theme ships `_config.en.yml` next to `_config.yml`. It has exactly the same keys, with English comments and defaults. Copy it as the starting point for your `_config.flatpaper.yml`.
:::

## Basics and Global Options

### Interface Language (language)

The theme's built-in interface text (navigation labels, search states, pagination, accessibility labels and so on) follows the `language` field in your Hexo **site** `_config.yml`:

```yaml
language: en
# or a priority list
language:
  - en
  - zh-CN
```

- Supported languages: `zh-CN` and `en`.
- A string is matched directly; a list is matched in order, and the first supported language wins.
- When `language` is empty, missing or not supported, FlatPaper falls back to `zh-CN`.

Only the theme's own interface strings are translated. Post content, site data and your own configuration values are left as written.

The theme ships two example configs: `_config.yml` (Chinese comments and defaults) and `_config.en.yml` (English comments and defaults). They share an identical key structure, so pick whichever matches your site language as the base for `_config.flatpaper.yml`.

### Navigation Menu (menu & nav)

```yaml
menu:
  Home:
    link: /
    icon: home
  Links:
    link: /links/
    icon: link
  About:
    link: /about/
    icon: user
  # Nested menu example
  Posts:
    icon: folder
    item:
      Categories:
        link: /categories/
        icon: folder
      Tags:
        link: /tags/
        icon: tag
      Archives:
        link: /archives/
        icon: archive

nav:
  enable: false
  menu:
    - title: Live DEMO
      item:
        - name: FlapaperDemo
          link: https://flatpaper.nep.me/
          icon: leaf
        - name: Homulilly
          link: https://homulilly.com/
          icon: https://homulilly.com/images/avatar.jpg
    - title: Project
      item:
        - name: Flatpaper Tools
          link: https://hexotag.nep.me
          icon: https://hexotag.nep.me/icon.svg
```
- `menu`: the main navigation menu, with icons and nested second-level menus.
- `nav`: the extra navigation in the header (the button in front of the site name), handy for links to external projects.

`icon` is resolved through the built-in icon registry. Unprefixed names prefer Lucide, so older values such as `icon: archive` keep working. Add a prefix to use Font Awesome Free 6:

```yaml
menu:
  GitHub:
    link: https://github.com/
    icon: fa-brands:github
  Delete:
    link: /trash/
    icon: fa-solid:trash-can
```

FlatPaper bundles the Lucide and Font Awesome Free 6 icon definitions. At generation time it only outputs the symbols that templates and config actually use, and it never loads an external icon CDN.

Font Awesome Free 6 icons are by Fonticons, Inc., with SVG icons under CC BY 4.0; Lucide icons are under the ISC License. See `source/_data/icons/NOTICE.md` for the notices.

### Site Icon (favicon)

```yaml
favicon: /images/favicon.png
```

The bundled `/images/favicon.png` is used by default. You can point it at another image under the site's `source/` directory or at an absolute URL. Set it to `false` to omit `<link rel="icon">` and let the browser request `/favicon.ico` from the site root.

### Background Effect (background)

```yaml
background:
  style: default
```
Options:
- `default` (paper grain)
- `grid`
- `line` (ruled lines)
- `cross`
- `dotted`

### Global Style Tweaks (tape, color, tags, links, buttons)

```yaml
# Default theme color: orange | purple | sakura | blue | pink | green | black
color: green

# Master switch for tape decorations.
tape:
  enable: true

# Tag style: tape | pill
tags:
  style: tape

# Friend links style: default | tape
links:
  style: tape

# Icon button style: circle (default round, 1px dashed) | tape (scrapbook: ink-blob
# corners, hand-placed tilt, washi-tape stripes on hover)
# Applies to: header logo/menu/search/palette/theme toggle, social links, post
# reaction buttons, TOC toggle, search close, and the narrow-screen drawer close.
buttons:
  style: circle
```

- `color`: the default theme color. Choose from fresh palettes such as `orange`, `purple`, `sakura`, `blue`, `pink`, `green` and `black`.
- `tape.enable`: master switch for tape decorations.
- `tags.style`: tag style.
- `links.style`: friend link card style.
- `buttons.style`: icon button style.

### Footer (footer)

```yaml
# Footer:
# - left supports HTML. Placeholders: {year}=current year, {name}=site _config.yml author.
# - powered controls the theme credit. Set powered to false, or set enable: false, to hide it.
#   row: first (default, appended to the end of the first link row) | last (end of the last row) | own (its own row)
# - links accepts a flat link list for one row, or nested link lists for multiple rows. Links in one row use " · " as the separator.
#   Entries accept name / link / title. For icon-only links omit name and set an icons array
#   (e.g. fa-regular:copyright); aria-label sets the accessible name explicitly.
# - typed adds a typewriter next to the copyright line. Disabled by default.
#   effect: true types it out, false shows the first sub entry directly; loop repeats.
#   source: false = sub only | 1 = hitokoto.cn | 2 = yijuzhan.com | 3 = jinrishici.com.
#   The fetched quote shows first, then the sub list loops; cdn overrides the Typed.js URL.
#   If the CDN is unreachable or times out (6s) it falls back to plain text.
# Defaults when footer is not configured: left "(c) {year} {author}", right "Powered by Theme FlatPaper".
footer:
  left: '© {year} By {name}'
  powered:
    enable: true
    prefix: Powered by Theme
    name: FlatPaper
    link: https://github.com/Homulilly/hexo-theme-flatpaper
    # row: first
  typed:
    enable: false
    effect: true
    loop: true
    start_delay: 300
    type_speed: 150
    back_speed: 50
    # source: 1
    # cdn: https://cdn.jsdelivr.net/npm/typed.js@2.1.0/dist/typed.umd.js
    # sub:
    #     - Write the days down slowly.
  links:
    # Filing / copyright link examples:
    # - name: ICP License XXXXXXXX
    #   link: https://beian.miit.gov.cn/
    # - link: /copyright
    #   title: Copyright
    #   aria-label: Copyright
    #   icons:
    #     - fa-regular:copyright
    #     - fa-brands:creative-commons-by
    #     - fa-brands:creative-commons-nc
    #     - fa-brands:creative-commons-nd
    -
      - name: Terms
        link: /terms
      - name: Privacy
        link: /privacy
    -
      - name: Flatpaper Tools
        link: https://hexotag.nep.me/
```

- **`powered.row`**: which row holds the theme credit. Defaults to `first` (appended to the end of the first link row); `last` appends it to the end of the last link row, and `own` gives it a row of its own, before all link rows. You can also turn the credit off with `powered: false`.
- **`links` entry fields**:
  - `name` / `text`: the visible text, tried in that order.
  - `link`: the target URL; without it the entry renders as plain text.
  - `icons` / `icon`: an array of icon names or a single icon, rendered before the text. Set `icons` without `name` for an icon-only link (such as Creative Commons license icons).
  - `iconSize`: icon size, `1em` by default (follows the footer font size).
  - `title`: output as the `title` attribute and **not** shown as visible text (it is only used as visible text when there is neither `name` / `text` nor `icons`).
  - `aria-label`: the accessible name; icon-only links fall back to `title` when it is not set.
- **`typed` typewriter effect**:
  - `footer.typed` renders a typewriter to the right of the `©` copyright line; `home_hero.typed` uses the same fields to take over the home hero's `bio` slot.
  - `source` accepts `false` (only `sub`), `1` (Hitokoto), `2` (Yijuzhan) or `3` (Jinrishici). The fetched quote shows first, then the `sub` list loops (`1` and `2` add a "from …" attribution). These quote APIs serve Chinese sentences.
  - When `sub` is empty, `home_hero.typed` falls back to `home_hero.bio` / `profile.bio`, and `footer.typed` falls back to the site `subtitle`.
  - Typed.js is loaded from a CDN on demand (only once, even with both enabled). If the CDN errors or does not answer within 6 seconds, the first entry is shown as plain text, so the slot is never left empty.

## Sidebar and Profile

### Profile (profile)

The profile card in the sidebar.

```yaml
profile:
  role: Daily notes
  bio: A short introduction about who you are and what you want people to remember.
  # Avatar image path under the site's source/ directory. Leave empty to use the CSS default avatar.
  avatar:
  # Avatar shape: square (default, original square) or circle (applies a circular mask).
  avatar_shape: square
  # Profile card site stats. Empty or false hides it; true shows text only; any other non-empty value renders as a link.
  site_info:
    # posts: /archives/
    # categories: /categories/
    # tags: /tags/
  social:
    # Form 1: key -> URL. The icon is matched by key name.
    # GitHub: https://github.com/yourname
    # Form 2: object -> explicitly choose a built-in icon for custom names or aliases.
    # Mastodon:
    #   url: https://mastodon.social/@yourname
    #   icon: send
    #   tooltip: Find me on Mastodon
    # Form 3: fully custom SVG. Provide child elements such as <path>/<circle>.
    # The container viewBox is 24x24 and color uses currentColor.
    # Zhihu:
    #   url: https://www.zhihu.com/people/yourname
    #   tooltip: Zhihu profile
    #   svg: '<path d="M2 2 L22 22"/>'
  rss:
    enable: true
    path: /atom.xml
```
Social icons are recognized automatically by key name (such as github or twitter). You can also pick a built-in icon or provide fully custom SVG. The object form accepts any registry name, for example `icon: send`, `icon: fa-brands:mastodon` or `icon: fa-solid:globe`. The `tooltip` field customizes the text shown on hover/focus; the key name is used when it is not set.

### Welcome Card (welcome)

The welcome card in the sidebar (the right column by default), for a few words about the site or a promotional link.

```yaml
welcome:
  label: Today
  title: Write the days down slowly
  text: Not every day is spectacular, but there is always something worth keeping.
  cta_text: Start reading
  cta_link: archives/
  # Custom cover image. Leave empty to use the CSS mountain illustration.
  # Supports site-relative paths (such as /images/welcome.jpg under source/) or absolute URLs.
  # image:
```

## Home Page and Posts

### Home Hero (home_hero)

The opening screen on the home page. It is **disabled** by default. The profile card inside it reads your site information by default, and every field can be overridden here.

You can choose whether to set a background image, and you can list several images to pick one at random.

You can also place draggable stickers, and stickers can carry links.

```yaml
# Home opening hero. Disabled by default, so existing sites are unchanged.
# When enabled, it reuses profile avatar, bio, social links, and RSS unless overridden here.
home_hero:
  enable: false
  # title: My Journal
  # subtitle: Today
  # bio: A short note for readers landing here.
  # avatar: /images/avatar.jpg
  # avatar_shape: circle
  #
  # Background image. Empty uses the paper background; a list picks one at random per load.
  # image: /images/hero.jpg
  # image:
  #   - /images/hero-1.jpg
  #   - /images/hero-2.jpg
  # Narrow screens (≤760px): true reuses image; false falls back to paper;
  # or set a dedicated image (excluded from the random pick).
  # mobile_image: /images/hero-mobile.jpg
  # Progressive loading: a blurred preview fades into the full image, plus a scroll exit effect.
  # Shows image directly if loading fails or JS is off.
  image_progressive: true
  # Small blur-layer image (aim for <100k); no random-image APIs. Omit to use the paper colour.
  # image_placeholder: /images/hero-lqip.jpg
  # Typewriter in the bio slot, same fields as footer.typed; falls back to bio when sub is empty.
  typed:
    enable: false
  #   source: 1
  #   sub:
  #     - Write the days down slowly
  # Background overlay opacity [top, bottom], 0-1.
  # image_overlay: [0.2, 0.2]
  # Sticker CTA text and target.
  # cta_text: Start reading
  # cta_link: "#flatpaper-home-content"
  # Sticker CTA style: built-in paper presets 01-09, random, or an image path (used as the whole button background).
  # cta_background: 01
  # Override the preset color: brown/pink/orange/green/yellow/blue/violet/accent or a #hex.
  # cta_color: accent
  # Override the preset sticker: none/flower/bear/tulip/sprout/star/sparkle/heart/tape or an image path.
  # cta_sticker: heart
  #
  # Quick navigation links in the hero. When configured, they replace the default wavy divider.
  # hero_links:
  #   - name: Archives
  #     link: /archives/
  #   - name: Categories
  #     link: /categories/
  #   - name: Flatpaper Tools
  #     link: https://hexotag.nep.me
  #     alt: Flatpaper Tools
  stickers:
    enable: true
    draggable: true
    # Text on the built-in note sticker.
    # note_text: Today
    # Custom image stickers. Up to 5 custom stickers are rendered, plus the built-in note.
    # link is optional; omit it for draggable decoration only.
    # items:
    #   - image: /images/stickers/memo.png
    #     alt: Journal sticker
    #     size: 96
    #   - image: /images/stickers/github.png
    #     alt: GitHub
    #     link: https://github.com/yourname
```

- **`mobile_image` (narrow-screen background)**: both a switch and an image source. `true` (default) reuses `image`; `false` falls back to the paper background on narrow screens so the stickers stay clear; an image path (such as `/images/hero-mobile.jpg`) is used on its own on narrow screens (`≤760px`). It is excluded from the random pick over the `image` list, which makes it a good place for a portrait crop.
- **`image_progressive` & `image_placeholder` (progressive loading and scroll exit)**:
  - When enabled, a Gaussian-blurred small image (`image_placeholder`) is painted first. Once the full image has loaded, the photo layer zooms and fades in on top of it, so the backdrop never shows through mid-handoff. Without a placeholder no blur layer is rendered, and the photo fades in straight over the paper colour. The entry is triggered by the image load, so a cached image starts right away.
  - The random pick for multiple images and the loading sequence run in a small inline script inside the hero, before the first frame. They do not depend on `main.js`, and the first image is never requested only to be swapped out.
  - When you scroll down, the photo stays pinned in the viewport, zooms in place and gradually blurs, while the bottom edge of the hero wipes up over it like a curtain. The photo stays opaque throughout, and the stickers and profile card are untouched. With reduced motion (`prefers-reduced-motion`) there is no scroll effect, and the photo scrolls away with the hero.
  - It fails open: with JS disabled, `image` is shown directly; on a 404 the blur layer is removed; a request still pending after 8 seconds releases the photo layer, and the photo covers the placeholder whenever it arrives.
  - Note: do not point `image_placeholder` at a random-image API, or the blur layer will preview a different photo.
- **`typed` (typewriter effect)**: takes the same fields as `footer.typed` and takes over the hero `bio` slot. When `sub` is empty it falls back to `home_hero.bio` or `profile.bio`. It is off by default (since v0.6.0); set `typed.enable: true` to turn it on.
- **Sticker CTA button (`cta_*`)**:
  - Clicking it smoothly scrolls to the home content (clear of the fixed header). `cta_text` changes the button text and `cta_link` changes the target anchor.
  - The button is a paper card drawn in CSS. It adapts to dark mode and its width follows the text. Try color and sticker combinations online with [Flatpaper Tools - CTA](https://hexotag.nep.me/cta).
  - `cta_background` picks a built-in preset (each preset is a "color + sticker" pair; the default is the neutral `01`):

    | Preset | Color (`cta_color`) | Sticker (`cta_sticker`) |
    | :--- | :--- | :--- |
    | `01` | `brown` | none (`none`) |
    | `02` | `pink` | `flower` |
    | `03` | `brown` | `bear` |
    | `04` | `orange` | `tulip` |
    | `05` | `green` | `sprout` |
    | `06` | `yellow` | `star` |
    | `07` | `blue` | `sparkle` |
    | `08` | `violet` | `heart` |
    | `09` | `blue` | `tape` |

    `random` picks one of the 9 presets on every page load. A custom image path (such as `/images/my-cta.webp`) switches to a `180×60` button that uses the whole image as its background (`cta_color` and `cta_sticker` have no effect then).
  - `cta_color`: overrides the preset color. Accepts `brown`, `pink`, `orange`, `green`, `yellow`, `blue`, `violet`, `accent` (follows the theme accent color), or a hex value such as `#e8899a`.
  - `cta_sticker`: overrides the preset sticker. Accepts `none`, `flower`, `bear`, `tulip`, `sprout`, `star`, `sparkle`, `heart`, `tape`, or a custom image path (such as `/images/my-sticker.png`; a square transparent PNG/SVG works best). With `random`, an explicitly set `cta_color` or `cta_sticker` stays fixed and only the other one is randomized.

> Because the stickers are draggable, links to other sites inside the hero ask for confirmation before leaving.

### Lists and Layout

```yaml
# Maximum excerpt length for home post cards when no <!-- more --> marker is present.
excerpt_length: 96
# Number of random posts shown in the sidebar.
random_posts: 5
# Random post candidate pool size. Pick from the latest N posts at generation time; 0 or empty means unlimited.
random_posts_pool: 100
# Latest-post card below the post TOC in the article sidebar. Disabled by default; limit defaults to 5.
latest_posts:
  enable: false
  limit: 5
# Number of related posts at the bottom of posts. 0 disables it; unset defaults to 3.
related_posts: 4
```

### Featured Carousel (featured)

```yaml
# Featured posts on the home carousel. Up to 4 items; match by post slug, path, or title.
featured:
  # - hello-world
  # - markdown-elements-showcase
  # - 2026/05/09/weekend-photowalk-notes

# Carousel autoplay interval in milliseconds. 0 disables autoplay.
featured_autoplay: 5000

# Zigzag edge effect on the left side of featured images.
featured_image_zigzag: true
```

### Post Top Image (post_top_img)

```yaml
# Article top image mode:
# empty disables it; top_img only uses post front-matter top_img; fallback uses top_img first, then cover/thumbnail/image/banner/first inline image.
post_top_img:
  mode: fallback
```

### Article Style (article)

```yaml
# Whether bold text in article content uses the accent color. Set false to keep plain bold only.
article:
  strong_accent: true
```
Whether bold text in posts uses the theme accent color. When turned off, only the default bold is kept.
- `tags.style`: `tape` or `pill` (post tag style)

### Blocks and Code (note & code)

```yaml
# {% note %} block appearance:
#   flat      Solid left bar + pale background fill (default)
#   simple    No background, only solid left bar + thin border
#   modern    Fully filled rounded box with no left bar
#   sticky    Sticky-note style: square corners, subtle lower-right shadow, centered top tape
#   disabled  Remove all decoration and keep semantic structure
# icons: show circular icon badges before body/title (true | false)
note:
  style: sticky
  icons: true

# Code block appearance theme: simple | dark | sand | light
code:
  theme: simple
```

## Comments and Interaction

### Comment System (comments)

Rendered only on posts and standalone pages.

```yaml
# Comment system: twikoo | artalk. Empty or removed disables comments.
# Rendered only on posts and standalone pages (layout: page). A single page can opt out with front-matter `comments: false`.
comments:

# Twikoo (https://twikoo.js.org). Deploy your own backend first: https://twikoo.js.org/quick-start.html
twikoo:
  envId:                                # Twikoo backend URL, for example https://twikoo.example.com
  # cdn:                                # Optional. Defaults to twikoo@2 on jsDelivr (follows 2.x); set a full URL to pin an exact version or use a mirror.

# Artalk (https://artalk.js.org). Deploy your own backend first: https://artalk.js.org/guide/deploy.html
artalk:
  server:                               # Artalk backend URL, for example https://artalk.example.com
  site:                                 # Site name. Must match a site registered in the Artalk dashboard.
  # cdn_css:                            # Optional. Defaults to artalk@2 on jsDelivr (follows 2.x); set a full URL to pin an exact version.
  # cdn_js:                             # Optional. Same as above; keep it on the same version as cdn_css.
```

The frontend SDKs load from jsDelivr by default and track major version 2 (`twikoo@2`, `artalk@2`), so they pick up 2.x minor updates automatically. The frontend version has to match your backend: if the backend is still on an older major version, or you want to pin an exact version, put a full URL in `cdn`, `cdn_css` or `cdn_js`, for example `https://cdn.jsdelivr.net/npm/twikoo@1.7.9/dist/twikoo.all.min.js`. Keep Artalk's `cdn_css` and `cdn_js` on the same version.

### Reaction Buttons (reactions)

Adds custom pop-overs (such as payment QR codes) above the comments at the bottom of a post.

```yaml
# Custom action items appended to the post reaction row (comments / share), commonly used for rewards or tips.
# Hovering or clicking the button opens a bubble with an image, usually a payment QR code. Multiple items are supported.
# Fields:
#   type   Currently only image is supported.
#   name   Text next to the button, such as Reward / Weixin / Alipay. Defaults to Reward.
#   icon   Icon name: gift (default) | alipay | weixin | paypal | heart or any built-in icon.
#   align  left (beside Comments) | right (beside Share, default).
#   image  Image path under the site's source/ directory, such as /images/reward.jpg, or an absolute URL.
#   title  Optional bubble title. Defaults to name.
reactions:
  custom:
    # - type: image
    #   name: Reward
    #   icon: weixin
    #   align: right
    #   image: /images/reward-weixin.jpg
    #   title: Weixin reward
    # - type: image
    #   name: Alipay
    #   icon: alipay
    #   align: right
    #   image: /images/reward-alipay.jpg
```

### Friend-Circle-Lite (fcl)

```yaml
# Friend-Circle-Lite compatible data.
# https://github.com/willow-god/Friend-Circle-Lite
# During generation, FlatPaper reads source/_data/links.yml and emits /friend.json.
# Only friend links with a non-empty rss field are written to friend.json.
# Use that URL as Friend-Circle-Lite's spider_settings.json_url.
fcl:
  friend_json:
    enable: true
    path: friend.json
```

## Advanced and Extensions

### Search Index Limit (search)

```yaml
# Frontend search index limit. 0 or empty means unlimited. Lower it on large sites to reduce the first JSON payload.
search:
  limit: 0
```

### Analytics and Ads

```yaml
# Umami analytics (https://umami.is)
# When enable is true, an Umami tracker is injected before </head> on every page:
umami:
  enable: false
  host:                                 # Example: analytics.example.com
  website_id:                           # Example: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
  # domains: example.com,www.example.com

# Google Analytics 4 / Google tag (gtag.js)
google_analytics:
  enable: false
  measurement_id:                       # Example: G-12345678

# Google AdSense
# When enable is true and client is valid, the AdSense loader is injected into <head> on every page.
# client  Publisher ID, such as ca-pub-1234567890123456
adsense:
  enable: false
  client:
  account: false
  # Preset ad slots. Empty values are not rendered.
  slots:
    post_top:
    post_bottom:
    sidebar:
```

- **umami**: privacy-friendly open-source website analytics.
- **google_analytics**: the Google Analytics 4 (GA4) measurement ID.
- **adsense**: the Google AdSense client ID and the `post_top`, `post_bottom` and `sidebar` ad slots.

### Integrations

```yaml
# Fancybox image lightbox (https://fancyapps.com/fancybox/)
# When enabled, images in posts and standalone pages (layout: page) are automatically wrapped by Fancybox.
fancybox:
  enable: true
  # cdn_css:                            # Optional. Override the default jsDelivr CSS.
  # cdn_js:

# Google Fonts. Disabled by default; when enabled, FlatPaper injects the Google Fonts CSS into <head>.
# Set cdn to a mirror domain to replace https://fonts.googleapis.com, for example https://fonts.loli.net.
google_fonts:
  enable: false
  cdn: https://fonts.googleapis.com
  # text_font: Noto Sans JP:wght@400;700
  # text: ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789
  fonts:
    # - Noto Sans SC
  mono:
    # - JetBrains Mono
```

- **fancybox**: adds a click-to-zoom, swipeable lightbox to images in posts.
- **google_fonts**: injects custom fonts, with a configurable CDN and a separate monospace font list (`mono`).

### Custom Injection (inject)

Inject raw HTML at the end of `<head>` or `<body>`.

```yaml
# Custom CSS and JS injection.
# head: each item is output before </head> as-is.
# bottom: each item is output before </body> as-is.
# Items must be complete HTML strings, such as <link>, <script>, or <style>.
inject:
  head:
    # - <link rel="stylesheet" href="/css/custom.css" media="defer" onload="this.media='all'">
    # - <script src="/js/xxx.js"></script>
  bottom:
    # - <script src="/js/xxx.js" defer></script>
```
