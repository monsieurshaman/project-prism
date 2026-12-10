# Project Prism

**A home for experiments, games, and handy tools.**

[Visit Prism](https://proprism.pages.dev/) · [GitHub repository](https://github.com/monsieurshaman/project-prism)

Project Prism is a small collaborative project group and the **Progressive Web App (PWA)** that serves as its central hub. It brings together games, experiments, web apps, and practical tools under one place.

Prism is the platform and front door; the individual experiences inside it are sub-apps and projects. The collection is not limited to its flagship projects.

## Explore Prism

**[Open the Prism website →](https://proprism.pages.dev/)**

The hub organizes its collection into three main areas:

- **Games** — playable projects and experiences.
- **Apps & oddities** — smaller apps, experiments, and curious creations.
- **Tools** — practical utilities.

## Flagship projects

These are the two main flagship projects currently associated with Prism.

### Sand Box 3D (SB3D)

An interactive 3D physics playground built around **Babylon.js** and **Cannon.js**. Experiment with objects and physics in a browser-based 3D sandbox.

- Initial release: January 20, 2026
- [Open Prism to find SB3D](https://proprism.pages.dev/)

### Rift Runners 2D (RR2D)

A **top-down progressive survival arcade game** built with **Phaser.js**. Its current Prism listing identifies it as PC-only.

- Initial release: May 30, 2026
- [Open Prism to find RR2D](https://proprism.pages.dev/)

Flagship status is a distinction, not a requirement for inclusion. Smaller sub-apps and utilities are also part of the Prism ecosystem.

## Apps, experiments & tools

Alongside its flagship projects, the repository's service-worker configuration includes routes and cached resources for smaller experiences such as:

| Area | Projects |
| --- | --- |
| Apps & oddities | Is My Computer On? (`ismycompteureron`), DevCheck, Not Moving, GIF View, MathLOL, CoinSort, WebSend |
| Tools | LapScan, PixelPeek, Gyro3D |

The collection can evolve over time. Visit the live website for the current library and availability.

## Platform support

Prism is browser-based, so website access and full platform support are not the same thing. The project's published support policy is:

| Platform | Support level | Notes |
| --- | --- | --- |
| Android | **Full support** | Intended Prism experience, including PWA installation and standalone use where supported by the browser. |
| Windows | **Full support** | Intended web and PWA experience through a compatible modern desktop browser. |
| Apple devices (iPhone, iPad, Mac) | **Limited experience** | The website is accessible, but some installation, standalone, offline, or browser-integrated features may be limited or behave differently. |
| Other browser-capable devices | **Varies** | Access and features depend on the device, operating system, and browser. |

PWA installation and offline behavior depend on browser capabilities, service-worker support, successful resource caching, and browser storage policies. Installing Prism is not required to visit the website.

For the project's detailed compatibility notes, see [support.txt](https://proprism.pages.dev/support.txt).

## How Prism works

Prism is built with web technologies and uses PWA capabilities to provide an app-like experience.

- **Browser-based:** open the website using a compatible modern browser.
- **Installable:** supported browsers and platforms may offer an option to install Prism.
- **Offline-capable:** the service worker can cache supported resources for later use. Offline availability depends on successful caching and browser storage behavior.
- **Centralized:** the hub brings multiple independent projects and utilities together under one brand.

The repository includes the main site, a web app manifest, a service worker, and the individual project directories.

## Repository layout

```text
project-prism/
├── index.html          # Main Prism hub
├── manifest.json       # PWA manifest
├── sw.js               # Service worker and resource caching
├── changelog.json      # Changelog data
├── about.txt           # Project overview and credits
├── support.txt         # Device support and compatibility notes
├── SandBox3D/          # Sand Box 3D
├── RiftRunners2D/      # Rift Runners 2D
├── Tools/              # Tools section / launcher
├── Other/              # Apps and oddities section / launcher
├── project-assets/     # Shared project assets
└── LICENSE             # Apache License 2.0
```

## Run locally

You can inspect or run the project locally by cloning the repository:

```bash
git clone https://github.com/monsieurshaman/project-prism.git
cd project-prism
```

Serve the directory using a local HTTP server, then open the local address in your browser. For example, if Python is installed:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

Use an HTTP server rather than opening `index.html` directly with a `file://` URL. Service workers and some PWA features require a supported secure context; localhost is treated as a secure context by modern browsers.

## Credits

Project Prism is created and led by **monsieurshaman**.

- **monsieurshaman** — creator and lead developer. [GitHub](https://github.com/monsieurshaman)
- **Hakuシ** — co-developer and tester; Minecraft Java modder. [GitHub](https://github.com/nokkum)
- **ShinobiAkira** — YouTuber and tester. [YouTube](https://www.youtube.com/@ShinobiAkiraGD)

Honorable mentions: **Leo Alexis** and **friends at college**.

## Project information

- [Prism website](https://proprism.pages.dev/)
- [About Project Prism](https://proprism.pages.dev/about.txt)
- [Device support information](https://proprism.pages.dev/support.txt)
- [GitHub repository](https://github.com/monsieurshaman/project-prism)

## License

This repository includes an [Apache License 2.0](LICENSE).

---

<p align="center">
  Made with curiosity by <a href="https://github.com/monsieurshaman">monsieurshaman</a>.
  <br />
  <a href="https://proprism.pages.dev/">Visit Project Prism</a>
</p>
