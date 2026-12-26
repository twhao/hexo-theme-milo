# Milo

[简体中文](README.md) · English

Milo is a lightweight Hexo theme for personal blogs. It puts writing and the author's profile first, using EJS, CSS, and plain JavaScript with a responsive layout.

[Live demo](https://demo.tanwenhao.com) · [User guide](docs/en/README.md) · [Configuration reference](docs/en/configuration.md)

![Milo v0.6.0 English desktop homepage](https://raw.githubusercontent.com/twhao/hexo-theme-milo/v0.6.0/docs/images/guide/home-en.jpg)

The screenshot shows the v0.6.0 desktop homepage. See the [user guide](docs/en/README.md) for more screenshots.

## Features

- Simplified Chinese and English interfaces, with light, dark, and system appearance modes.
- Post covers and excerpts, pre-generated WebP variants, a table of contents, optional reading progress, code copying, and an optional lightbox.
- Author profile, custom navigation, social links, static full-text search, archives, categories, and tags.
- Built-in Atom and RSS 2.0 feeds, social sharing metadata, and optional Disqus comments.

## Quick start

You need Node.js, npm, and a working Hexo site. Git installation also requires Git. Milo declares Node.js 18+, and Hexo 8.1.2 requires Node.js 20.19+. Use a supported Node.js LTS release. Node.js 22, 24, and 26 have been tested with Hexo 8.1.2. If you are new to Hexo, start by [creating a site](docs/en/README.md#installation).

### Install with npm

Run this command in your Hexo site root:

```sh
npm install hexo-theme-milo
```

To pin this version, run `npm install hexo-theme-milo@0.7.0`. [npm package](https://www.npmjs.com/package/hexo-theme-milo)

### Install with Git

Run these commands from your site root:

```sh
git clone https://github.com/twhao/hexo-theme-milo.git themes/milo
npm install --prefix themes/milo --omit=dev
```

The clone uses the current default branch. To select a fixed version, follow the [installation guide](docs/en/README.md#installation) for tags and source archives.

### Enable and preview

In your site root, edit `_config.yml`:

```yaml
theme: milo
language: en
```

Install the renderers, generators, and development server required by the site, then start the preview:

```sh
npm install hexo-renderer-ejs hexo-renderer-marked hexo-generator-index hexo-generator-archive hexo-generator-category hexo-generator-tag hexo-server
npx hexo clean
npx hexo server --ip 127.0.0.1
```

Open the local address printed in the terminal. Copy either the [English-commented template](_config.en.yml.example) or the [Chinese-commented template](_config.yml.example) to your site root as `_config.milo.yml`. Both have the same settings. The [user guide](docs/en/README.md#pages-and-navigation) shows how to create search, category, tag, and about pages.

To try custom colors, an author profile, navigation, and the lightbox together, start with the [Demo configuration example](examples/_config.milo.yml) instead. Its opening comments list where to copy the companion pages. The theme includes the sample image.

### Optional short links and excerpts

For URLs like `/post/markdown/`, set `permalink: post/:post_key/` in the **Hexo site** configuration and assign a stable, unique `post_key` to each post. Upgrading Milo preserves existing URLs. Set up redirects before migrating.

Use `excerpt` or place `<!-- more -->` after an introduction. Otherwise Milo extracts body text. See [Writing posts](docs/en/README.md#writing-posts).

## Resources

- [Changelog](CHANGELOG.md) · [Upgrade and uninstall](docs/en/README.md#upgrade-and-uninstall) · [Troubleshooting](docs/en/README.md#troubleshooting)
- [Report an issue](https://github.com/twhao/hexo-theme-milo/issues) · [Releases](https://github.com/twhao/hexo-theme-milo/releases) · [MIT license](LICENSE)
