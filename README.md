# KDAG Blog Explorer

A Blog & Resource Explorer built with React.js for the KDAG Web Team Selection 2026.

## Features

- Browse blog posts across multiple domains (Technology, Data Science, Sports, Finance)
- Live search by title or author name
- Filter by domain and tags simultaneously
- Dedicated detail page for each blog post
- Fully responsive — works on mobile and desktop
- Built with React + React Router + Vite

## Project Structure

```
kdag-blog/
├── index.html              # HTML entry point
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
└── src/
    ├── main.jsx            # React app entry point
    ├── App.jsx             # Router setup
    ├── App.css             # Global styles
    ├── data.json           # All blog post data
    ├── components/
    │   ├── Navbar.jsx      # Top navigation bar
    │   └── BlogCard.jsx    # Individual blog card
    └── pages/
        ├── BlogList.jsx    # Main listing page with search & filters
        └── BlogDetail.jsx  # Full blog post detail page
```

## Setup & Running Locally

Make sure you have **Node.js** installed (download from https://nodejs.org if not).

### Step 1 — Install dependencies

```bash
npm install
```

### Step 2 — Start development server

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

### Step 3 — Build for production (before deploying)

```bash
npm run build
```

## Deployment (Vercel)

1. Push this project to a public GitHub repository
2. Go to https://vercel.com and sign in with GitHub
3. Click "Add New Project" and import your repository
4. Vercel auto-detects Vite — just click Deploy
5. Your live URL will be ready in ~1 minute

## Adding More Blog Posts

Open `src/data.json` and add a new object to the array following this structure:

```json
{
  "id": 7,
  "title": "Your Post Title",
  "author": "Author Name",
  "date": "2026-05-25",
  "domain": "Technology",
  "tags": ["Tag1", "Tag2"],
  "summary": "A short description shown on the listing page.",
  "content": "The full content shown on the detail page."
}
```
