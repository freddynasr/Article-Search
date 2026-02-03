# Article Search

This is a little search app: you type in a box, and it shows you articles that match. Whatever you searched for shows up highlighted in the results.

## Running it

You’ll need Node 18 or newer and npm (or yarn/pnpm/bun). Then:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and use the search box. Results update as you type, and matches are highlighted. For a production build, run `npm run build` and then `npm start`. There’s also `npm run lint` if you want to run the linter.

## What’s in the repo

- **page.tsx** – The main page and layout for the search UI.
- **SearchBox.tsx** – The search input and the list of result cards.
- **HighlightedText.tsx** – The bit that actually highlights the search term inside each title and excerpt.
- **articles.ts** – The list of articles (title + excerpt). Edit this file to change or add content.

Tech-wise it’s Next 16 (App Router), React 19, TypeScript, and Tailwind.

## How the highlighting works

`HighlightedText` gets a string (e.g. a title or an excerpt) and the current search query. It splits that string on every occurrence of the query using a regex with the `"gi"` flags—so it’s case-insensitive and finds every match. Each piece is either wrapped in a `<mark>` (so it gets the yellow highlight) or left as normal text. That way we keep the original casing: if the article says “React” and you search “react”, you still see “React” in the result, just highlighted.

One thing to watch out for: if someone searches for something like “a.b” or “1+1”, those characters are special in regexes and would mess up the split. So before we do anything we run the query through a small `escapeRegExp` helper that escapes characters like `.`, `*`, `+`, `?`, etc., so they’re treated as literal. After that, the split-and-wrap logic works no matter what the user types.
