# Tabs Block

[Theme feature overview: post blocks and interactive components](https://flatpaper.nep.me/2026/06/11/theme-feature-overview/)

Use `{% tabs %}` to create tabs inside a post. It is especially handy for switching between code in several languages, or for grouping and comparing content.

::: details Image preview
![fpwiki-tabs.png](https://img.nep.me/p/fpwiki-tabs.webp)
:::

## Basic Syntax

```text
{% tabs [Unique name], [index] %}
Optional description, shown above the tabs
<!-- tab [Tab caption] -->
Content of tab 1
<!-- endtab -->
<!-- tab [Tab caption] -->
Content of tab 2
<!-- endtab -->
{% endtabs %}
```

- **`[Unique name]`**: the unique name of this group of tabs. Tabs without a caption are labelled `Unique name 1`, `Unique name 2` and so on.
- **`[index]`**: which tab is open by default (starting from 1). `-1` collapses all tabs so that only the tab captions are shown.
- **`[Tab caption]`**: the caption of the tab.

## Example

```text
{% tabs Languages, 1 %}
A code example you can switch between:

<!-- tab Python -->
`print("Hello World")`
<!-- endtab -->

<!-- tab JavaScript -->
`console.log("Hello World");`
<!-- endtab -->

{% endtabs %}
```

In the example above, the first tab (Python) is open by default.

Too tedious to write by hand?

Try this tool: [Flatpaper Tools - Tabs](https://hexotag.nep.me/tabs)
