# Inventory Manager API

Node.js, Express, and MongoDB API for the Inventory Manager frontend.

## Run locally

```bash
npm install
npm run dev
```

The API runs at `http://localhost:3001` by default.

## Environment variables

- `MONGODB_URI` — MongoDB connection string. Defaults to local MongoDB.
- `PORT` — hosting provider port. Defaults to `3001` locally.
- `CLIENT_ORIGIN` — deployed frontend URL. Multiple URLs can be separated with commas.

## Deploy to Render

1. Push this folder to a GitHub repository.
2. Create a Render Web Service from that repository; `render.yaml` includes the commands.
3. Add `MONGODB_URI` from MongoDB Atlas.
4. After deploying the frontend, add its URL as `CLIENT_ORIGIN` and redeploy.

## API routes

- `GET /api/products`
- `POST /api/products`
- `PATCH /api/products/:id/stock`
- `DELETE /api/products/:id`
