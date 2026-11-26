# Installation

Make sure you already have a Hexo site initialized locally.

If you do not have a Hexo blog yet, follow the [official Hexo documentation](https://hexo.io/docs/) to install Hexo and create a site.

## 1. Download the Theme

In the site root, clone the theme into `themes/flatpaper`:

```bash
git clone https://github.com/Homulilly/hexo-theme-flatpaper.git themes/flatpaper
```

## 2. Enable the Theme

Edit `_config.yml` in the Hexo site root and set the theme to `flatpaper`:

```yaml
theme: flatpaper
```

For an English site, also set the site language so the theme's interface text is shown in English (see [Interface Language](/en/config#interface-language-language)):

```yaml
language: en
```

## 3. Copy the Theme Config

In the site root, copy the theme's config template to a site-level theme config file:

```bash
cp themes/flatpaper/_config.en.yml _config.flatpaper.yml
```

In the Windows Command Prompt (cmd), use:

```bat
copy themes\flatpaper\_config.en.yml _config.flatpaper.yml
```

Then make your changes in `_config.flatpaper.yml`. Hexo reads `_config.flatpaper.yml` from the site root automatically and lets it override the matching keys in the theme's own `_config.yml`, so updating the theme never overwrites your settings.

`_config.en.yml` is the English template: it has exactly the same keys as `_config.yml`, with English comments and defaults. Copy `_config.yml` instead if you prefer the Chinese comments.

## 4. Install Dependencies

FlatPaper has no npm dependencies of its own beyond a default Hexo setup. Some optional features need the matching Hexo plugins:

### RSS

```bash
npm install hexo-generator-feed --save
```

Then add the following to the site `_config.yml`:
```yaml
feed:
  enable: true
  type: atom
  path: atom.xml
  limit: 20
  content: true
```
### Sitemap
To generate a sitemap, install `hexo-generator-sitemap` and add the sitemap settings to the site `_config.yml`:

```bash
pnpm add hexo-generator-sitemap
```

```yaml
sitemap:
  path: sitemap.xml
```

## 5. Preview Locally

Run the following command in the Hexo site root to start a local server:

```bash
hexo server
```

Open `http://localhost:4000` in your browser to preview your blog.
