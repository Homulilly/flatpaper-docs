# Reward List

List your supporters with the `rewardlist` tag in the body of a standalone page such as your About page, and they are rendered as scrapbook-style sticky-note cards. Each card is a colorful strip of paper with washi tape and a slight tilt, with a round avatar in the top-right corner.

::: tip Version requirement
The `{% rewardlist %}` / `{% rewardlistfrom %}` tags need theme v0.6.0 or later. On earlier versions, use the hand-written HTML structure below.
:::

## Tag Syntax

One supporter per line, with fields separated by `|` in the order `nickname | amount | date | avatar`. Only the nickname is required, and fields in the middle can be left empty (`nickname || 2026-01-01`):

```markdown
{% rewardlist %}
Homura | ¥100 | 2026-08-14
Madoka | ¥50 | 2026-08-09 | /images/madoka.jpg
Mami
{% endrewardlist %}
```

Without an avatar, the card shows the first character of the nickname in the top-right corner.

## Reading From a Data File

For a long list, put it in a site data file and read it with `rewardlistfrom`. The argument is a data path: the first segment is a file name under `source/_data/`, and the rest are keys inside the file (the same syntax as `stackalbumnav`). The fields are `name` / `amount` / `date` / `avatar`:

```yaml
# source/_data/rewards.yml
list:
  - name: Homura
    amount: ¥100
    date: 2026-08-14
  - name: Madoka
    amount: ¥50
    date: 2026-08-09
    avatar: /images/madoka.jpg
```

```markdown
{% rewardlistfrom rewards.list %}
```

## Summary Line

Both tags print a summary line below the list (the number of supporters and the latest date). Add `nototal` after the tag name or the data path to remove it:

```markdown
{% rewardlist nototal %}
...
{% endrewardlist %}

{% rewardlistfrom rewards.list nototal %}
```

## Hand-written HTML

The tags output exactly the structure below, so you can also write it by hand in a Markdown page:

```html
<div class="reward-list">
  <div class="reward-list__item reward-list__item--p1">
    <img class="reward-list__avatar no-zoom" src="/images/donor.jpg" alt="Nickname" loading="lazy" referrerpolicy="no-referrer">
    <span class="reward-list__name">Nickname</span>
    <div class="reward-list__bottom">
      <span class="reward-list__amount">¥100</span>
      <time class="reward-list__date">2026-01-01</time>
    </div>
  </div>
</div>
<p class="reward-list__total">Total <strong>1</strong> · Latest update: <time datetime="2026-01-01">2026-01-01</time></p>
```

### Text Avatar Fallback

If a supporter has no avatar image, drop the `<img>` and use `.reward-list__avatar--text` to show the first character of the nickname instead:

```html
<span class="reward-list__avatar reward-list__avatar--text" aria-hidden="true">N</span>
```

## Look and Features

- **Amount tiers colored automatically (RMB banknote colors)**:
  A client-side script parses the number in `.reward-list__amount` and applies the matching banknote-colored badge, so you never write amount color classes by hand:
  - `≥ 100`: red (`reward-list__amount--100`)
  - `≥ 50`: green (`reward-list__amount--50`)
  - `≥ 20`: tan (`reward-list__amount--20`)
  - `≥ 10`: blue (`reward-list__amount--10`)
  - `≥ 5`: purple (`reward-list__amount--5`)
  - `≥ 1`: olive green (`reward-list__amount--1`)
  *(To set it manually, add one of the classes above to the element and it overrides the automatic choice.)*
- **Cycling note colors**: five paper colors from `reward-list__item--p1` to `reward-list__item--p5` (red / blue / green / orange / purple). The tape on top switches color with the paper.
- **No lightbox zoom**: the avatar image has the `no-zoom` class, so Fancybox does not wrap it and break its top-right sticker position.
- **Responsive and dark mode**: a multi-column grid on desktop that switches to a single column on narrow screens, with full support for dark mode and `prefers-reduced-motion`.
