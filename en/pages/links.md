# Friend Links

The friend links page shows your site's friend links as a grid of cards.

In `source/links/index.md`, set `type: link`:

```yaml
---
title: Friend Links
type: link
subtitle: A subtitle or short introduction for your friend links
top_img:               # top image (optional)
---

Body text written here is shown above the friend link cards.
```

## Friend Link Data

The theme reads `source/_data/links.yml` in the site root as the data for the cards (create the `_data` folder by hand if it does not exist). The basic format is:

```yaml
- class_name: Tech Friends
  class_desc: Blogs we visit each other often
  link_list:
    - name: GitHub
      link: https://github.com/
      avatar: https://github.githubassets.com/favicons/favicon.svg
      descr: A code hosting and collaboration platform for developers.
```

## Top Image

You can use
```yaml
top_img: https://img.nep.me/p/flatpaper/links-top.webp
```

![links-top.png](https://img.nep.me/p/flatpaper/links-top.webp)

Preview: [Homulilly - Friends](https://homulilly.com/friends/)
