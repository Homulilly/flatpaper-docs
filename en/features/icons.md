# Built-in Icons

FlatPaper uses a built-in icon registry that **extracts and bundles only the SVG icons a page actually uses**, based on your config and templates. There are no external dependencies and no icon CDN to load, which keeps pages fast.

The theme currently supports two popular icon sets: **Lucide** and **Font Awesome Free 6**.

## Browse the Icons

Pick the icons you need from the official search pages:

* **Lucide**: [Lucide Icons ↗](https://lucide.dev/icons)
* **Font Awesome 6**: [Font Awesome Free 6 search ↗](https://fontawesome.com/search?o=r&m=free)

## Setup

You can use these icons freely in the navigation menu, the brand links (the extra header navigation), the profile social links and elsewhere:

* **Configuration guide**: see [Configuration - Navigation Menu ↗](/en/config#navigation-menu-menu-nav) for the basics.

### Naming Rules and Examples

#### 1. Lucide Icons (Preferred by Default)
Icon names without a prefix are matched against Lucide first.
```yaml
menu:
  Home:
    link: /
    icon: home        # the Lucide home icon
  Archives:
    link: /archives/
    icon: archive     # the Lucide archive icon
```

#### 2. Font Awesome Free 6 Icons (Prefix Required)
Font Awesome icons need their category prefix:
* `fa-brands:` for brand icons (Brands)
* `fa-solid:` for solid icons (Solid)
* `fa-regular:` for regular icons (Regular)

```yaml
menu:
  GitHub:
    link: https://github.com/
    icon: fa-brands:github       # Font Awesome Brands
  Delete:
    link: /trash/
    icon: fa-solid:trash-can     # Font Awesome Solid
```

#### 3. Profile Social Links
The object form of social links supports either icon set as well:
```yaml
profile:
  social:
    GitHub: https://github.com/yourname    # default icon matched by key name
    Mastodon:
      url: https://mastodon.social/@yourname
      icon: fa-brands:mastodon             # a Font Awesome brand icon
    Blog:
      url: https://homulilly.com
      icon: globe                          # a Lucide icon
```

## Notices

The bundled icons belong to their original authors and are licensed as follows:

* **Lucide icons** come from the Lucide project under the [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE).
* **Font Awesome Free 6.7.2 icons** are by Fonticons, Inc. The SVG icons are under [CC BY 4.0](https://fontawesome.com/license/free), the fonts under SIL OFL 1.1, and the code under MIT.
* The full notice file is `source/_data/icons/NOTICE.md` in the theme root.
