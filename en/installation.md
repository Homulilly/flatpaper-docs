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

## 3. Install Dependencies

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

## 4. Preview Locally

Run the following command in the Hexo site root to start a local server:

```bash
hexo server
```

Open `http://localhost:4000` in your browser to preview your blog.
