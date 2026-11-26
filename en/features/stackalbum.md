# Stack Album

FlatPaper provides a stacked album tag that shows a group of photos in a post or standalone page, piled up like a deck of cards. Click the top photo and it is lifted off and slides to the bottom of the stack (in the style of the HyperOS gallery). The top card stays sharp, while the cards underneath get a depth-of-field blur.

## 1. Basic Stack Album (`stackalbum`)

Wrap a group of Markdown images in the `{% stackalbum %}` tag:

```markdown
{% stackalbum %}
![Landscape](https://example.com/landscape.jpg "h")
![Portrait](https://example.com/portrait.jpg "v")
![Auto](https://example.com/auto.jpg)
{% endstackalbum %}
```

### Parameters and Options

- **Container size**: the tag takes an optional `width,height` argument for the container size (default `480,480`), for example `{% stackalbum 520,480 %}`. The actual height is the larger of the `height` argument and the height the cards need, so many portrait cards never overflow into the text below.
- **Card orientation**: declare each image's orientation in its Markdown title:
  - `"h"`: landscape card (`480×320`)
  - `"v"`: portrait card (`320×480`)
  - Without a title, the client works out the orientation from the image's own aspect ratio.
- **Interaction and accessibility**:
  - Clicking the top card plays the flip animation (lift `0.26s` → slide down `0.38s`). Clicks are locked while it plays so rapid clicks do not overlap.
  - Keyboard support: focus the stack and press `Enter` or `→` to move to the next photo.
  - In narrow screens or narrow columns, the whole stack scales down proportionally to fit the available width.

---

## 2. Hover-to-Flip List (`stackalbumnav`)

`{% stackalbumnav <data path> %}` renders a **small stack plus a list of titles**. Hovering or keyboard-focusing a name in the list flips the matching cover to the top of the stack; moving away or losing focus restores the original order. It works great on an About page for anime, books, films, games and other lists.

### Usage

The data path is required. Its first segment is a file name (without extension) under the site's `source/_data/` directory, and each following segment, separated by dots `.`, drills one level deeper until it reaches a list.

```markdown
{% stackalbumnav about.comic.comic_list %}
{% stackalbumnav anime.list %}
{% stackalbumnav books %}
```

For example, `{% stackalbumnav about.comic.comic_list %}` reads `source/_data/about.yml`:

```yaml
comic:
  comic_list:
    - name: 鲤氏侦探事务所
      href: https://www.bilibili.com/bangumi/media/md28351530
      cover: https://img.example.com/cover.webp
```

### Field Aliases

Each entry in the list accepts several common field names:

| Purpose | Accepted fields |
| :--- | :--- |
| Title | `name` or `title` |
| Link | `href`, `link` or `url` |
| Cover | `cover`, `image` or `src` |

> If the data path cannot be resolved, does not point to a list, or the list is empty, the tag outputs nothing.

## Behavior and Features

- **Hotlink protection friendly**: album images carry `referrerpolicy="no-referrer"` by default, so they load from common hotlink-protected image hosts (such as Bilibili's `i0.hdslb.com`). If a single image fails, the policy is applied and the image is retried once.
- **No lightbox conflicts**: album images have the `no-zoom` class, so the theme's Fancybox lightbox does not wrap them and a click only flips the card.
- **Graceful without JS**: with JavaScript disabled, the cards stay in a normal block layout and every photo can be viewed in full.
