# Church of Innocent Sinners

Website for the Church of Innocent Sinners, built with React, TanStack Router and Tailwind CSS.

## Development

```sh
npm install
npm run dev
```

## Build for hosting

```sh
npm run build
```

This creates a static site in `dist/` (every page pre-rendered to HTML). Upload everything
inside `dist/`, including the hidden `.htaccess` file, to `public_html` on your host
(Hostinger, Namecheap, or any cPanel / Apache host). The site must be served from the domain root.

## Bank details for donations

The Donate page shows the church's bank details so people can give by bank transfer.
Open `src/data/site.ts`, find `bankDetails`, and paste the account number and the routing
number between the quotes. Check that `accountName` matches the name on the bank account.
Then run `npm run build` again and upload the new `dist/`.

While either number is empty, the Donate page asks visitors to contact the church instead.

## Tests

```sh
npm test
```
