# FleetFlow website

The website is a standalone Next.js project with TypeScript and Tailwind CSS. The Flutter repository is separate. Fonts, the illustrative race photo, and app screenshots are served locally.

## Local development

Use Node.js 22 or newer. From the website directory, run `npm ci` and `npm run dev`. Open [localhost](http://localhost:3000).

- Edit the landing page in `app/page.tsx` and shared layout in `app/layout.tsx`.
- Update the contact address and GitHub release URL in `app/site.tsx`.
- Run `npm run typecheck`, then `npm run build` and `npm start` to preview a production build. Both builds use Webpack.

## Store listing links

Deploy this directory to a Next.js host. Use the public HTTPS domain followed by each path below.

| Path | Purpose |
| --- | --- |
| `/` | Product or marketing URL |
| `/support` | Support URL, setup instructions, and email |
| `/privacy` | Privacy policy URL |
| `/privacy#deletion` | Local data controls and deletion requests |
| `/terms` | Terms of use and data limitations |

Before submission, test the public URLs without signing in. Verify the support inbox, email retention practices, hosting logs, and policy text against the released app. Keep the in-app privacy information, store disclosures, and website consistent. The current app has no user accounts. Revisit deletion requirements if that changes.

See [Apple App Review](https://developer.apple.com/app-store/review/) and [Google Play User Data](https://support.google.com/googleplay/android-developer/answer/10144311) for submission guidance.
