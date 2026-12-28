# Zulqarnain Imran — Portfolio 

Single-page Next.js App Router portfolio with React, Three.js and locally hosted Inter. The dark theme is the default. The theme switch remembers the visitor’s choice on the same device.

## Run locally

Use Node.js 24 with npm. From the folder containing package.json, run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To test a production build, stop the dev server and run

```sh
npm run build
npm start
```

## Publish on Vercel

Extract this ZIP, put the contents in the root of your GitHub repository and import the repository into Vercel. Choose the Next.js preset and keep the default build and output settings. No credentials are needed for the current site. The separate HTML preview is for local viewing only.

## Update the site

- Edit the contact details, four featured cases, capabilities and experience in `app/content.js`. Featured cases open on the page and link to their live sites. Teez1 shows its public sign-in screen.
- The contact form validates a brief and opens a prefilled draft for the visitor to send in their email app. The site stores no form submissions and has no mail server. Visitors can include a WhatsApp callback number. To enable direct WhatsApp messages, set `contact.whatsapp` to your verified international phone number using digits only. For Pakistan, start with 92 and omit the local leading zero. Then rebuild and deploy.
- The project archive is a snapshot of 104 published projects on [Behance](https://www.behance.net/zulqarnain-imran). RIFT also has a featured case. Entries in `app/archive.json` contain the title, category, Behance gallery path and local image filename. The first nine are UI/UX projects. View more reveals up to 15 additional projects per click. The full presentations open on Behance.
- Local assets live in `public/work`. There are 102 original Behance covers. Adorn Accessories and Illustrations have text links because their covers were unavailable. Set the cover field to a local filename when adding a cover. Add new projects to the JSON file as you publish them.
- Replace `public/Zulqarnain-Imran-CV.pdf` to update the combined CV. Both download links use that file.
- Edit page sections in `app/page.js`, site metadata in `app/layout.js` and styling in `app/style.css`. The interactive Z is in `app/sculpture.js`. It supports pointer drag and arrow keys. A still image appears with reduced motion or when WebGL 2 is unavailable.
