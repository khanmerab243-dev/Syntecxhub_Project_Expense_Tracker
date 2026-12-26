# Expense Tracker

A responsive expense tracker built with React and Vite.

## Features

- Add and delete expenses
- Filter by category
- Totals, transaction count and top category
- Sample data loaded from a mock API (`public/expenses.json`)
- Changes are saved in the browser

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal. To create a production build, run `npm run build`.

## Hooks used

| Hook | Purpose |
| --- | --- |
| `useState` | Form inputs, expenses, filter, loading and error state |
| `useEffect` | Fetching the sample data and saving changes |
| `useRef` | Moving focus between form fields |
| `useMemo` | Filtered list and summary totals |
| `useCallback` | Stable add and remove handlers for memoized components |

## Notes

To change the currency, edit the formatter in `src/utils.js`. To reload the sample data, clear the site's local storage.
