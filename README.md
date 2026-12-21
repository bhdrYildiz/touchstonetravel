This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project structure

- `app/[lang]/` contains localized routes. A route's private components live in its `_components/` folder.
- `app/[lang]/_components/` contains home-only sections. Each section has one component file.
- `components/site/` contains shared layout and navigation. `components/sections/` contains shared page sections, and `components/travel/` contains shared travel components.
- `data/tours/` contains the experience catalog and activity data. `data/tour-packages/` contains package data and itineraries.
- `i18n/messages/` contains interface copy. Custom styles live in `app/globals.css`.

The site loads Urbanist and Manrope through `next/font`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
