# DSP Reader

![DSP Reader logo](./images/logo.png)

DSP Reader is an Adobe XD panel plugin created to load and explore a Design System Package (DSP) directly inside XD.

The plugin reads a DSP folder from disk, parses the package metadata and content files, and exposes them in a searchable panel so designers can browse documentation, inspect tokens, review typography, and access component-related assets without leaving Adobe XD.

Adobe highlighted DSP Reader in the post [Adobe XD Extension for Visual Studio Code 1.1 Update](https://medium.com/adobetech/adobe-xd-extension-for-visual-studio-code-1-1-update-c466e8c72f34), positioning it as the Adobe XD side of the DSP workflow for designers.

## Portfolio note

This repository is being published primarily as a portfolio and historical source release.

It intentionally preserves the original project structure and dependency graph from the time the plugin was built, including private or internal packages that were part of the original development environment. Because of that, a fresh `npm install` may not be fully reproducible in a modern public environment without access to those original packages or registries.

The goal of this public release is to document the plugin's architecture, implementation approach, Adobe XD integration, and DSP workflow support, rather than to present it as a currently maintained production plugin.

This repository is source-available under a custom portfolio license. See [LICENSE](./LICENSE).

## Why this project exists

DSP was proposed by Adobe as an open folder-based format for sharing design system information across tools. The Adobe Exchange listing for DSP Reader described the plugin as a way to read that package structure inside XD, while Adobe's 2020 post about the Adobe XD extension for Visual Studio Code referenced DSP Reader as the designer-facing companion for consuming DSP content in Adobe XD.

## What the plugin supports

- Loading a local DSP folder that contains `dsp.json`
- Reading `data/docs.json`, `data/components.json`, `data/fonts.json`, and `data/tokens.json`
- Rendering documentation written in Markdown with basic HTML support
- Browsing color, size, custom, alias, and typography tokens
- Searching across docs, components, fonts, and tokens
- Applying colors, sizes, and typography values to the current XD selection
- Copying token values and SVG assets to the clipboard
- Opening linked Creative Cloud Library sources for components
- Toggling a compact mode for denser browsing

## Expected DSP structure

This project targets the original DSP 1.0-era structure documented by Adobe:

```text
my-dsp/
├── dsp.json
├── assets/
│   └── *.svg
└── data/
    ├── components.json
    ├── docs.json
    ├── fonts.json
    └── tokens.json
```

For the full specification, see the official DSP documentation:

- [AdobeXD/design-system-package-dsp](https://github.com/AdobeXD/design-system-package-dsp)

## Project structure

- `src/`: React-based panel UI and XD integration logic
- `components/pulse-xd/`: bundled helper library used by the plugin
- `references/legacy/`: archived development artifacts kept for historical context
- `manifest.json`: Adobe XD plugin manifest
- `webpack.config.js`: historical build config that outputs `main.js` locally

## Historical context

- Adobe Exchange app: DSP Reader
- Publisher: Fireblade
- Original Adobe Exchange publish date: October 20, 2020
- Last Adobe Exchange version listed: `1.4.7`, updated on December 8, 2020
- Adobe XD compatibility listed on Exchange: XD `30.0` or higher

This repository is best understood as the source release of that 2020 Adobe XD plugin.

## Local development

The original development workflow was based on Adobe XD plugin development plus a local webpack build:

```bash
npm install
npm run build
# generates main.js locally
# or
npm run watch
```

Then load the plugin folder in Adobe XD using the plugin developer workflow.

## Current repository status

This codebase is historically valuable and is being preserved as a public source release of the original plugin.

Some dependencies referenced by the original project were private or tied to the author's development environment at the time. They are intentionally kept as part of the historical record of how the plugin was built.

For that reason, the repository should be read first as a portfolio artifact and source reference. The included source files, manifest, assets, and historical references are the primary materials preserved here.

## References

- [Adobe Exchange listing](https://exchange.adobe.com/apps/cc/5955aebf/dsp-reader)
- [Adobe Tech post: Adobe XD Extension for Visual Studio Code 1.1 Update](https://medium.com/adobetech/adobe-xd-extension-for-visual-studio-code-1-1-update-c466e8c72f34)
- [DSP specification](https://github.com/AdobeXD/design-system-package-dsp)
