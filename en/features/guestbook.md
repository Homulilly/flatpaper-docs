# Guestbook

FlatPaper comes with a distinctive guestbook that renders ordinary blog comments as a "message wall" of colorful sticky notes, making it more fun for readers to leave a message.

## Quick Setup

Create the guestbook page from the site root with Hexo:

```bash
hexo new page guestbook
```

Then edit the generated `source/guestbook/index.md` and set its `type` to `guestbook`:

```yaml
---
title: Guestbook
type: guestbook
page_size: 12
---

Write a few lines here as the guestbook's opening (Markdown supported). It is rendered above the message wall.
```

## Front-matter Options

The guestbook page supports the following front-matter options:

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `type` | String | Required | Must be `guestbook` to enable the message wall layout. |
| `page_size` | Number | `12` | How many notes are shown per batch (default 12, maximum 50). The rest load through the "Show more messages" button. |

## Requirements

Before using the guestbook, enable and configure one of the following comment systems in the theme config `_config.yml`:
- **Twikoo** (`comments: twikoo` with `twikoo.envId`)
- **Artalk** (`comments: artalk` with `artalk.server`)

*Without a comment system, the wall shows a hint about the missing configuration.*

## Behavior and Features

- **Personalized look**: each message's note color, the color of the tape on top and the tilt angle are all derived deterministically from the message ID, giving the wall a pleasantly scattered layout.
- **Sort modes**: messages are shuffled by default (a scattered sticky-note layout), and a toggle switches to "latest first" (a tidy grid that is easier to read in order).
- **Smart content extraction**: notes show the message as plain text and pull image and emoji thumbnails out of Twikoo HTML or Artalk Markdown/HTML. Unsafe image URLs are filtered out.
- **What is shown**:
  - The wall only shows top-level messages (up to the latest 100). Replies in threads are available in the regular comment section at the bottom of the page.
  - Every note has a "View original comment" link that smoothly scrolls to the matching message in the comment section below.
  - Twikoo messages show their avatars. Artalk's public API does not return avatar URLs, so in Artalk mode notes use the first character of the nickname as the avatar.
