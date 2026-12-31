<p align="center"><img src="https://raw.githubusercontent.com/twhao/hexo-theme-milo/v0.8.0/docs/images/milo.svg" width="80" height="80" alt="Milo"></p>

<p align="center"><strong>Beautiful by default. Designed for reading.</strong></p>

<p align="center"><a href="README.md">简体中文</a> · English</p>

Milo is a lightweight, minimalist Hexo theme for personal blogs.

From typography to page layout, the details are already taken care of. Add your personal information and start writing.

[Live demo](https://demo.tanwenhao.com) · [User guide](docs/en/README.md) · [Configuration reference](docs/en/configuration.md) · [Changelog](CHANGELOG.md)

![Milo homepage with the English interface on desktop and mobile](https://raw.githubusercontent.com/twhao/hexo-theme-milo/v0.8.0/docs/images/home-en.webp)

The screenshots show the default colors and layout of v0.8.0.

## Design philosophy

Good defaults should work for most people without adjustment.

Milo brings typography, line spacing, reading width, whitespace, and interactions together in a cohesive design, with fewer settings for you to manage.

Choose your avatar, add a short bio, and pick an accent color. Leave the typography and layout to Milo.

## Features

### Reading experience

- Typography and line lengths that adapt to the screen.
- A nested table of contents that highlights the current section.
- Syntax highlighting, one-click code copying, and styles for tables and blockquotes.
- An optional reading progress bar and image lightbox.
- Print and PDF layouts.

### Appearance and layout

- Light and dark modes, with an option to follow the system setting.
- Responsive layouts for desktops, tablets, and phones.
- Custom excerpts and post layouts with or without cover images.
- Simplified Chinese and English interfaces.

### Blog features

- An author card and a short bio. Social links appear on the About page by default. You can also show them in the desktop author card.
- Custom navigation and accent color.
- Archives, categories, tags, and static full-text search.
- Atom and RSS 2.0 feeds.
- Optional Disqus comments.

### Technical details

Built with EJS, CSS, and vanilla JavaScript, with no additional frontend framework required. Supports lazy-loaded images and pre-generated responsive WebP variants.

## Quick start

**New to Hexo?** Follow the [site setup guide](docs/en/README.md#installation) to create a site and install its dependencies. **Already have a site?** Go straight to its root directory.

Install Milo from the site root.

```sh
npm install hexo-theme-milo
```

The site needs EJS and Markdown renderers and the index, archive, category, and tag generators. Local previews also require `hexo-server`. Check your `package.json` and install only the missing packages from this list.

```sh
npm install hexo-renderer-ejs hexo-renderer-marked@7 hexo-generator-index hexo-generator-archive hexo-generator-category hexo-generator-tag hexo-server
```

Set the theme and language in your site’s `_config.yml`.

```yaml
theme: milo
language: en
```

**Create the four pages manually.** Copy the templates from `node_modules/hexo-theme-milo/examples/pages/` to the paths in [Pages and navigation](docs/en/README.md#pages-and-navigation). This sets up the category and tag indexes, About page, and search page.

Start the preview server and open the address shown in your terminal.

```sh
npx hexo clean
npx hexo server --ip 127.0.0.1
```

## Personalization

Milo’s default design is ready to use. You can add an avatar, name, bio, and social links, or choose an accent color. Set your name with `author` in the site’s `_config.yml`.

For optional settings, copy the [English template](_config.en.yml.example) or [Chinese template](_config.yml.example) to the site root as `_config.milo.yml`. See the [configuration reference](docs/en/configuration.md) and the [demo example](examples/_config.milo.yml). With npm, use the templates bundled with your installed version.

## Requirements

Milo requires Node.js 18 or later. Hexo 8.1.2 requires Node.js 20.19 or later. We recommend a supported Node.js LTS release. Milo has been tested with Hexo 8.1.2 on Node.js 22, 24, and 26.

## Resources

- [Git installation and version pinning](docs/en/README.md#installation) · [Upgrade and uninstall](docs/en/README.md#upgrade-and-uninstall)
- [Writing posts and excerpts](docs/en/README.md#writing-posts) · [Permalinks and short URL migration](docs/en/README.md#optional-short-urls)
- [Troubleshooting](docs/en/README.md#troubleshooting) · [Report an issue](https://github.com/twhao/hexo-theme-milo/issues)
- [npm package](https://www.npmjs.com/package/hexo-theme-milo) · [Releases](https://github.com/twhao/hexo-theme-milo/releases)

## License

[MIT License](LICENSE) · Copyright (c) 2026 Milo contributors
