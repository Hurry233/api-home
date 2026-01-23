# New API Homepage2

A lightweight React 18 single-page application showcasing the **New API** unified LLM gateway. The project is powered by Vite, Tailwind CSS, and Semi UI components and is ready to deploy to Vercel out of the box.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

### 3. Create a production build

```bash
npm run build
```

The generated static site is output to the `dist/` directory and can be deployed to any static hosting service, including Vercel.

## Project Structure

```
src/
├── App.jsx                # Application entry
├── index.css              # Global styles
├── index.jsx              # React entry point
└── pages/
    └── Home/
        └── index.jsx      # Landing page content
```

## Tech Stack

- **React 18** + **Vite** for the application runtime and tooling
- **Semi UI** for accessible UI components
- **Tailwind CSS** for utility-first styling and responsive layout
- **ES Modules** and modern build tooling ready for Vercel deployment

## Deployment on Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project into Vercel.
3. Use the default build command (`npm run build`) and output directory (`dist`).
4. Deploy — the included `vercel.json` handles single-page app routing.

## Available Scripts

| Command            | Description                         |
| ------------------ | ----------------------------------- |
| `npm run dev`      | Starts the Vite development server  |
| `npm run build`    | Builds the production bundle        |
| `npm run preview`  | Serves the production build locally |
| `npm run lint`     | Checks formatting with Prettier     |
| `npm run lint:fix` | Formats files with Prettier         |

## License

This project only contains the marketing homepage and is intended for demonstration and deployment as a standalone landing page.
