<div align="center">

![Animated header](https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:2563EB&height=180&section=header&text=React%20Memoization%20Lab&fontSize=38&fontColor=FFFFFF&animation=fadeIn)

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=900&color=60A5FA&center=true&vCenter=true&width=720&lines=See+how+stable+props+change+React+rendering.)](https://git.io/typing-svg)

[![License](https://img.shields.io/github/license/CyberLoop-dev/react-memoization-lab)](LICENSE)
[![Top language](https://img.shields.io/github/languages/top/CyberLoop-dev/react-memoization-lab)](https://github.com/CyberLoop-dev/react-memoization-lab)
[![Stars](https://img.shields.io/github/stars/CyberLoop-dev/react-memoization-lab?style=social)](https://github.com/CyberLoop-dev/react-memoization-lab/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/CyberLoop-dev/react-memoization-lab)](https://github.com/CyberLoop-dev/react-memoization-lab/commits/main)

<img src="assets/mark.svg" width="96" alt="React Memoization Lab mark">

</div>

## 🧭 Overview

A small React and TypeScript playground for exploring React.memo, useMemo, and useCallback. Change parent state and compare how stable versus newly-created object props affect a memoized child.

## ✨ Features

- 🧩 Uses React.memo with a visible child render counter.
- 🧠 Uses useMemo to preserve an object prop and calculate a derived value.
- 🔁 Uses useCallback to keep a child action callback stable.
- 🎛️ Lets you toggle stable and unstable props and observe the difference.

## 🖥️ Demo

The playground runs locally with Vite. No hosted demo or external API is required.

## ⚡ Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

## 🧰 Tech Stack

- **React 18** — component memoization and hooks.
- **TypeScript 5** — typed component props.
- **Vite 5** — local development and production build.
- **License** — MIT

## 🗂️ Folder Structure

```text
react-memoization-lab/
├── assets/mark.svg
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## 🛣️ Roadmap

- [ ] Add React Profiler measurements.
- [ ] Add examples with nested context providers.
- [ ] Add a comparison of memoization overhead for small and large props.

## 🤝 Contributing

Issues and pull requests are welcome. Keep examples reproducible and explain which prop identity or dependency changes cause a render.

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

![Animated footer](https://capsule-render.vercel.app/api?type=waving&color=0:2563EB,100:111827&height=110&section=footer&animation=fadeIn)

</div>
