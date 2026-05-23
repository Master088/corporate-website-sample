# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

axiom-corp/
├── src/
│   ├── types/index.ts          ← All TS interfaces (Service, TeamMember, Project…)
│   ├── data/index.ts           ← All mock data (typed arrays)
│   ├── hooks/index.ts          ← useReveal, useCountUp, useScrolled, useActiveSection
│   ├── components/
│   │   ├── Cursor.tsx          ← Custom gold cursor + trailing ring
│   │   ├── Navbar.tsx          ← Sticky nav, scroll-aware style, mobile drawer
│   │   ├── Hero.tsx            ← Full-screen dark hero, staggered reveal
│   │   ├── StatsBar.tsx        ← Scroll-triggered count-up animation
│   │   ├── Services.tsx        ← 6-card grid, full black hover fill
│   │   ├── About.tsx           ← Split layout, geometric SVG art
│   │   ├── Team.tsx            ← Hover-reveal bio cards
│   │   ├── Work.tsx            ← Portfolio with SVG dot patterns, outcome reveal
│   │   ├── Testimonials.tsx    ← Dark editorial quote cards
│   │   ├── Process.tsx         ← Numbered 4-step layout
│   │   ├── Clients.tsx         ← Auto-scrolling marquee
│   │   ├── Blog.tsx            ← 3-column insight cards
│   │   ├── Contact.tsx         ← Form with state + success state + CTA strip
│   │   └── Footer.tsx          ← 4-col dark footer
│   ├── App.tsx                 ← Root, calls useReveal globally
│   ├── index.css               ← Tailwind + custom animations
│   └── main.tsx
├── tailwind.config.js          ← Custom tokens (gold, ink, bone, cream…)
└── index.html                  ← Google Fonts loaded
```
