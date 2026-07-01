

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Getting Started / Cara Menjalankan Project

Jika kamu melakukan *clone* repository ini atau memindahkannya ke *device* yang berbeda, ikuti langkah-langkah berikut untuk menjalankan *project* secara lokal:

1. **Buka terminal** dan arahkan ke direktori *project* (jika belum berada di dalamnya):
   bash
   cd nama-folder-project

2. **Install dependencies** (pastikan Node.js sudah ter-install):
bash
npm install
*(Atau gunakan `yarn install` / `pnpm install` / `bun install` sesuai dengan package manager pilihanmu)*
3. **Jalankan development server**:
bash
npm run dev
4. Buka *browser* dan akses URL lokal yang muncul di terminal (biasanya `http://localhost:5173/`).

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

