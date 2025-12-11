# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
pnpm install
```

## Development

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

Create a D1 Database

```bash
pnpm dlx wrangler@latest d1 create <Database Name>
```

Change db:migrate:local package.json database name

Create a R2 File Storage Bucket

```bash
wrangler r2 bucket create <Bucket Name>
```



## Production

Build the application for production:

```bash
pnpm build
```

Locally preview production build:

```bash
pnpm preview
```


Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
