# FleetFlow website

The website is a standalone Next.js project with TypeScript and Tailwind CSS. The Flutter repository is separate. Fonts, the illustrative race photo, and app screenshots are served locally.

## Local development

Use Node.js 22 or newer. From the website directory, run `npm ci` and `npm run dev`. Open [localhost](http://localhost:3000).

- Edit the landing page in `app/page.tsx` and shared layout in `app/layout.tsx`.
- Update the contact address and GitHub release URL in `app/site.tsx`.
- Run `npm run typecheck`, then `npm run build` and `npm start` to preview a production build. Both builds use Webpack.

## Store listing links

GitHub Actions publishes the static site on pushes to `main`. To reproduce the Pages build locally, run `NEXT_PUBLIC_BASE_PATH=/fleetflow-website npm run build`. The exported site is in `out/`.

| Live URL | Purpose |
| --- | --- |
| [/](https://umutsoysal.github.io/fleetflow-website/) | Product or marketing URL |
| [/support/](https://umutsoysal.github.io/fleetflow-website/support/) | Support URL, setup instructions, and email |
| [/privacy/](https://umutsoysal.github.io/fleetflow-website/privacy/) | Privacy policy URL |
| [/privacy/#deletion](https://umutsoysal.github.io/fleetflow-website/privacy/#deletion) | Local data controls and deletion requests |
| [/terms/](https://umutsoysal.github.io/fleetflow-website/terms/) | Terms of use and data limitations |

Before submission, test the public URLs without signing in. Verify the support inbox, email retention practices, hosting logs, and policy text against the released app. Keep the in-app privacy information, store disclosures, and website consistent. The current app has no user accounts. Revisit deletion requirements if that changes.

See [Apple App Review](https://developer.apple.com/app-store/review/) and [Google Play User Data](https://support.google.com/googleplay/android-developer/answer/10144311) for submission guidance.
