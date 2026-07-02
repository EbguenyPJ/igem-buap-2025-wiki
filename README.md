# Team BUAP-Puebla 2025 Wiki

Wiki of the **iGEM BUAP-Puebla 2025** team, built with `TypeScript` and `React`.
Our project develops a **synthetic pulmonary surfactant** produced in the yeast
*Pichia pastoris* to help premature babies breathe — awarded a **gold medal** at
iGEM 2025. This site tells that story, guided by our mascot **Tochtli**.

This repository contains all coding assets that generate the team's wiki
(HTML, CSS, TypeScript, etc.).

Images, photos, icons, fonts and audio **MUST** be stored on `static.igem.wiki`
using [tools.igem.org](https://tools.igem.org), and videos **must** be embedded
from [iGEM Video Universe](https://video.igem.org). Local media kept under
`src/assets` (e.g. narration audio) is bundled by Vite at build time.

For up-to-date requirements, resources, help and guidance, visit
[competition.igem.org/deliverables/team-wiki](https://competition.igem.org/deliverables/team-wiki).

## Getting Started

Make sure you are comfortable with React web development before editing the code.

1. Clone the repository:
   ```bash
   git clone https://gitlab.igem.org/2025/buap-puebla
   cd buap-puebla
   ```
2. Install the dependencies (this project uses **npm**, see `package-lock.json`):

   ```bash
   npm install
   ```

   ### Important

   Use Node.js `^18.18.0 || >=20.0.0` to avoid compatibility issues (Node
   `v18.20.0` is recommended). Check your version with `node -v`.

3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Navigate to the files you wish to edit:
   - Route-level pages live under `src/app` (e.g. the interactive storybook at `src/app/tochtli-story/book-style`)
   - Page content components live under `src/contents` (e.g. `home.tsx`)
   - Page/route mapping is defined in `src/pages.ts`
   - Reusable components are under `src/components` (UI primitives in `components/ui`, custom ones in `components/visuals`)
   - Static data and copy live under `src/consts` (e.g. `dialogues/`, `tochtli-story-data.ts`)
6. Once you are done, **commit** the changes to the _main branch_ of the repository.
7. An automated GitLab CI pipeline will build, test and deploy the wiki to the iGEM server.

## Interactive Features

This wiki is more than static content — it's a narrated, cinematic experience:

- **Narrated homepage** — a scroll-driven storytelling section where Tochtli
  introduces the project. Each scene has optional **voice narration** (unlocked
  after the first user click, per browser autoplay policy) and an
  **Enable / Disable Sound** toggle.
- **Tochtli's Story — interactive audiobook** (`/tochtli-story/book-style`), a
  realistic page-flip book (`react-pageflip`) featuring:
  - **Audio-driven autoplay**: pages turn automatically when each scene's
    narration and dialogue finish.
  - **Manual reading**: flip page by page; each scene's audio plays individually
    when sound is enabled.
  - A floating **liquid-glass player bar** — previous / play-pause / next / mute
    and a scene indicator — that appears only once the story has started and
    raises its contrast on hover/focus.
  - A **"Play story"** button on the cover that starts autoplay and unlocks
    browser audio in a single gesture.
  - **Cinematic page turns** (slower flip, deeper shadow) with a Ken Burns
    zoom on the artwork, and full **`prefers-reduced-motion`** support.
  - Narration audio lives in `src/assets/audios` (homepage) and
    `src/assets/audios/comic` (storybook).

## Project Structure

Below are the important files and directories in this project:

    ├── README.md            -> The file you are currently reading
    ├── index.html           -> Single HTML entry file for the wiki
    ├── package.json         -> Project metadata, scripts and dependencies
    ├── vite.config.ts       -> Vite build configuration
    ├── tsconfig*.json        -> TypeScript configuration
    ├── package-lock.json    -> npm lock file
    └── src/
        ├── main.tsx         -> Application entry point
        ├── pages.ts         -> Page definitions and route mapping
        ├── app/             -> Route-level pages (e.g. tochtli-story/book-style)
        ├── assets/          -> Local assets (incl. audios/ and audios/comic/ narration)
        ├── components/      -> Reusable components
        │   ├── ui/          -> Radix-based UI primitives
        │   └── visuals/     -> Custom visual components (TochtliDialogue, etc.)
        ├── consts/          -> Static data & copy (dialogues/, tochtli-story-data.ts)
        ├── containers/      -> Main application container
        ├── contents/        -> Page content components (home.tsx, ...)
        ├── hooks/           -> Custom React hooks
        ├── lib/             -> Shared helpers (e.g. cn utility)
        ├── styles/          -> Global styles (globals.css)
        ├── types/           -> TypeScript type definitions
        └── utils/           -> Utility functions

## Technologies

- [React](https://reactjs.org) — UI library
- [TypeScript](https://www.typescriptlang.org) — typed JavaScript
- [Vite](https://vitejs.dev) — fast frontend tooling and builds
- [Tailwind CSS](https://tailwindcss.com) (+ `tailwindcss-animate`) — utility-first styling
- [Radix UI](https://www.radix-ui.com) — accessible, unstyled UI primitives (shadcn/ui-style)
- [Framer Motion](https://www.framer.com/motion/) — animations and transitions
- [react-pageflip](https://www.npmjs.com/package/react-pageflip) — realistic page-flip book
- [lucide-react](https://lucide.dev) — icon set
- [React Router](https://reactrouter.com) — declarative routing
- [react-scroll-parallax](https://www.npmjs.com/package/react-scroll-parallax) & [react-type-animation](https://www.npmjs.com/package/react-type-animation) — scroll and typing effects
- [Recharts](https://recharts.org) — charts
- [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) — forms and validation
- (Optional) [Prettier](https://prettier.io) — code formatter
