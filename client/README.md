# Inventory Manager

React frontend for managing products, opening quantities, stock movement, low-stock filtering, and product deletion.

## Run locally

```bash
npm install
npm run dev
```

The development server proxies `/api` requests to `http://localhost:3001`.

## Deploy to Vercel

1. Push this folder to a GitHub repository and import it into Vercel.
2. Set `VITE_API_URL` to the deployed API URL, for example `https://inventory-manager-api.onrender.com`.
3. Deploy. Vercel automatically runs `npm run build`.

After the Vercel deployment, copy its URL to the API's `CLIENT_ORIGIN` setting in Render.
