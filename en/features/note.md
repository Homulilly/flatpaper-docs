# Note Block

[Theme feature overview: post blocks and interactive components](https://flatpaper.nep.me/2026/06/11/theme-feature-overview/)

FlatPaper ships block-level tags compatible with the NexT theme, so your Markdown posts can use more expressive layouts.

Use the `{% note %}` tag to insert callouts in various styles.

::: details Image preview
![fpwiki-noteblock.png](https://img.nep.me/p/fpwiki-noteblock.webp)
:::

## Basic Syntax

```text
{% note [class] [title] %}
This is the content of a note block.
{% endnote %}
```

- **`class`**: optional, the color style of the note. Supports `default`, `primary`, `success`, `info`, `warning` and `danger`.
- **`title`**: optional. When a title is given, the note becomes collapsible.

## Examples

**Basic note:**
```text
{% note success %}
This is a Success note
{% endnote %}
```

**Collapsible note:**
```text
{% note warning This is a collapsible warning %}
Click the title to expand or collapse the details inside.
{% endnote %}
```

### Alternative Syntax (Markdown Container)

Besides the `{% note %}` tag, you can use the more Markdown-like `:::` container syntax. Both produce exactly the same result:

```text
::: success
This is a Success note
:::

::: warning This is a collapsible warning
Click the title to expand or collapse the details inside.
:::
```

> [!TIP]
> **Which syntax should I use?**
> * **`:::` container syntax**: quick and convenient to write. Keep in mind that if you later move to a theme that does not support it (such as NexT or Anzhiyu), these notes have to be rewritten (nothing breaks, but the `:::` markers are output as plain text).
> * **`{% note %}` tag syntax**: more portable. Most Hexo themes that support note blocks (NexT, Anzhiyu and others) understand this tag natively, which makes future migration seamless.
>
> We recommend generating the `{% %}` tags with [Flatpaper Tools](https://hexotag.nep.me/). It is faster to write and keeps your posts portable.

## Global Style
You can change the look of all note blocks in the theme config `_config.yml`:
```yaml
note:
  style: sticky # flat, simple, modern, sticky, disabled
  icons: true   # whether to show icons
```

::: info
FlatPaper's note block is designed for blogs migrating from NexT: any text after the type turns the note into a collapsible `details` element, rather than just showing a title.
:::
