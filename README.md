# Chess.com Leaderboard

A dark-themed leaderboard dashboard that displays the top Chess.com players across Rapid, Bullet, Blitz, and Tactics categories. Built with React and Vite, fetching live data from the [Chess.com Public API](https://www.chess.com/news/view/published-data-api).

## How to Run

Make sure you have **Node.js** installed, then:

```bash
npm install    # install dependencies (first time only)
npm run dev    # start the dev server
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

> The dev server proxies requests to `https://api.chess.com/pub` to bypass CORS, so data fetching only works through `npm run dev`.


