# JobShield Frontend

React, TypeScript and Vite interface for analyzing recruitment messages. Results are advisory and cannot establish whether an offer is genuine.

## Run locally

Install Node.js 18 or newer, then run

```sh
npm ci
npm run dev
```

Open http://localhost:5173. Run the JobShield backend on port 8080. Vite proxies `/api` requests to that port.

## Verify

```sh
npm test
npm run build
```

The analyzer includes example messages, input validation, risk scores, warning signs and verification tips. Remove personal information before submitting a message.
