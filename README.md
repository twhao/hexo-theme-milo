<p align="center"><img src="https://raw.githubusercontent.com/twhao/hexo-theme-milo/v0.8.0/docs/images/milo.svg" width="80" height="80" alt="Milo"></p>

<p align="center"><strong>开箱即美，专注阅读。</strong></p>

<p align="center">简体中文 · <a href="README.en.md">English</a></p>

Milo 是一款轻量、简洁的 Hexo 个人博客主题。

从文字排版到页面布局，每一处细节都经过精心设计。无需反复调整样式，填好个人信息，即可开始写作。

[在线演示](https://demo.tanwenhao.com) · [使用指南](docs/zh-CN/README.md) · [配置参考](docs/zh-CN/configuration.md) · [更新日志](CHANGELOG.md)

![Milo 简体中文首页在桌面和手机上的显示效果](https://raw.githubusercontent.com/twhao/hexo-theme-milo/v0.8.0/docs/images/home-zh.webp)

预览图展示 v0.8.0 的默认配色与布局。

## 设计理念

好的默认设计，应该让大多数人无需调整。

Milo 对字体、行距、阅读宽度、页面留白和交互方式做了统一设计，并尽量减少需要使用者自行决定的选项。

你仍然可以设置自己的头像、签名和主题颜色。至于排版和布局，交给 Milo 就好。

## 功能概览

### 阅读体验

- 自适应文字排版与阅读宽度。
- 多级目录与章节高亮。
- 代码高亮、一键复制、表格与引用样式。
- 可选的阅读进度条与图片灯箱。
- 专为打印和 PDF 导出优化的排版。

### 外观与布局

- 浅色、深色及跟随系统的外观模式。
- 适配桌面、平板和手机的响应式布局。
- 自定义文章摘要，支持有封面和无封面布局。
- 简体中文与英文界面。

### 博客功能

- 作者资料卡、个人签名与社交链接。社交链接默认显示在关于页，也可在桌面资料卡中显示。
- 自定义导航菜单与主题强调色。
- 文章归档、分类、标签与静态全文搜索。
- Atom 和 RSS 2.0 订阅。
- 可选的 Disqus 评论。

### 技术实现

基于 EJS、CSS 和原生 JavaScript 构建，无需额外的前端框架。支持图片懒加载及预生成的 WebP 响应式图片。

<a id="安装与启用"></a>

## 快速开始

**首次使用 Hexo**，请先按[建站指南](docs/zh-CN/README.md#安装与入门)创建站点并安装依赖。**已有站点**，直接进入站点根目录。

在站点根目录安装 Milo。

```sh
npm install hexo-theme-milo
```

站点需要 EJS 和 Markdown 渲染器，以及首页、归档、分类和标签生成器。本地预览还需要 `hexo-server`。检查站点的 `package.json`，只安装下列命令中缺少的包。

```sh
npm install hexo-renderer-ejs hexo-renderer-marked@7 hexo-generator-index hexo-generator-archive hexo-generator-category hexo-generator-tag hexo-server
```

在站点根目录的 `_config.yml` 中设置主题和语言。

```yaml
theme: milo
language: zh-CN
```

**手动创建四个页面。** 将 `node_modules/hexo-theme-milo/examples/pages/` 中的模板按[页面与导航](docs/zh-CN/README.md#页面与导航)复制到站点，创建分类总览、标签总览、关于页和搜索页。

启动本地预览，打开终端显示的地址。

```sh
npx hexo clean
npx hexo server --ip 127.0.0.1
```

## 个性化配置

Milo 的默认设计可以直接使用。你可以按需设置头像、昵称、签名、社交链接和主题颜色。昵称由站点 `_config.yml` 中的 `author` 设置。

需要调整时，将[中文模板](_config.yml.example)或[英文模板](_config.en.yml.example)复制到站点根目录，命名为 `_config.milo.yml`。详见[配置参考](docs/zh-CN/configuration.md)和 [Demo 配置范例](examples/_config.milo.yml)。通过 npm 安装时，请使用已安装版本附带的模板。

## 环境要求

Milo 要求 Node.js 18 或更高版本。Hexo 8.1.2 要求 Node.js 20.19 或更高版本。建议使用仍受支持的 Node.js LTS 版本。项目已在 Node.js 22、24、26 与 Hexo 8.1.2 的组合下验证。

<a id="更新与卸载"></a>

## 更多资料

- [Git 安装与固定版本](docs/zh-CN/README.md#安装与入门) · [升级与卸载](docs/zh-CN/README.md#升级与卸载)
- [文章写作与摘要](docs/zh-CN/README.md#文章写作) · [永久链接与短链接迁移](docs/zh-CN/README.md#可选的短链接)
- [常见问题](docs/zh-CN/README.md#常见问题) · [问题反馈](https://github.com/twhao/hexo-theme-milo/issues)
- [npm 软件包](https://www.npmjs.com/package/hexo-theme-milo) · [版本下载](https://github.com/twhao/hexo-theme-milo/releases)

## 许可证

[MIT 许可证](LICENSE) · Copyright (c) 2026 Milo contributors
