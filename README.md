This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, install the node dependencies.

```bash
npm i
# or
yarn
```

After installing the dependecies, run the prisma migration.

```bash
npx prisma migrate dev --name book-tracker
```

Create .env file in the root directory.
Look in the console log or directly in the dabase user table. Copy the id of the free created USER Id and put in the .env.
We will use this Id for relationship of storing book library since we don't have login.

```bash
NEXT_PUBLIC_USER_ID=9c5e635b-93ff-4a0c-9f49-6d53067c0961
```

Then run the application again.

```bash
npm run dev
or
yarn dev
```
