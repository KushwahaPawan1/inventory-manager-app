# Inventory Manager App

Full-stack inventory application with a React client and Express/MongoDB API.

```text
inventory-manager-app/
├── client/   # React + Vite frontend
└── server/   # Express + MongoDB backend
```

## Local development

1. Start MongoDB locally.
2. In `server`, run `npm install` then `npm run dev`.
3. In `client`, run `npm install` then `npm run dev`.

## Deployment

This project is set up for Render (API) and Vercel (frontend).

1. Deploy the `server` service to Render using the root `render.yaml`.
2. Set the Render `MONGODB_URI` value to a MongoDB Atlas connection string.
3. Deploy the `client` folder on Vercel and set `VITE_API_URL` to the Render API URL.
4. Add the Vercel deployment URL to Render as `CLIENT_ORIGIN`.

Local MongoDB cannot be used by a public cloud deployment because it only runs on your computer. Use MongoDB Atlas for the deployed database.
