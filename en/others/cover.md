# Generating Cover Images

Many people have asked how the post cover images (hero images) on the theme's demo site are made. Most of these hand-drawn, watercolor-sketch covers are generated with AI.

## Recommended Prompts

Send your post title and main content to ChatGPT together with one of the prompts below.

### With a Title (for Regular Covers)

If you want the cover to carry a prominent title, use this prompt:

::: info With title text

**Create a 2:1 blog post hero image for the post in a watercolor sketch style. Feature the title in large lettering, keep other text to a minimum, and add icons and imagery related to the post's content.**
:::

### Without Text (for the Top Image Fallback)

The theme supports a fallback mode for the `post_top_img` top image. The post page already renders the title on top of the image, so a top image full of text can clash or look cluttered. In that case, use this prompt instead:

::: info Without title text
**Create a 2:1 blog post hero image for the post in a watercolor sketch style. Do not include a prominent large title, though small text or code snippets may remain as background details. Focus on icons and imagery related to the post's content.**
:::

### Workflow

1. **Combine the input**: give the AI tool the prompt above along with your post's key points and title.
2. **Generate and pick**: the AI returns a 2:1 widescreen image in a watercolor sketch style.
3. **Use it on your blog**: save the image you like, upload it to an image host or put it in a folder such as `source/images/` in your Hexo project, and reference it in the post's front-matter.

```yaml
---
title: My New Post
date: 2026-06-26
# Reference your generated cover here
cover: /images/my-new-cover.jpg
---
```

That's all it takes to give every post a polished cover in a consistent style!
