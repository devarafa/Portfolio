# devarafa — Portfolio

Personal portfolio site for a React front-end developer and computer science student. Four sections — Home, Résumé, Projects and Contact — with a shared light/dark theme, hash-based navigation, responsive layouts and reduced-motion support.

## Stack

- React 19 and Vite 6
- Tailwind CSS 3 with custom design tokens in `src/index.css`
- Plain CSS and inline SVG; no UI component library

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Produce the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Structure

- `src/components/` — views, navigation, icons and shared UI
- `src/data/` — profile, projects, skills, experience, contact and navigation content
- `src/hooks/` — theme, hash routing and reveal behaviour
- `public/` — favicon, brand mark, hero visual and `robots.txt`

## Deployment

Vercel: import the repository, set the framework to Vite, build command `npm run build` and output directory `dist`.
