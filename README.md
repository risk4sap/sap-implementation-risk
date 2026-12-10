# SAP Implementation Risk & Corporate Awareness

Static Next.js awareness website for the `riskforsap/sap-implementation-risk` repository.

## Development

```bash
npm install
npm run dev
```

## Production export

```bash
npm run build
```

The static export is written to `out/`.

## GitHub Pages

The project is configured with the repository subpath:

`https://riskforsap.github.io/sap-implementation-risk/`

1. Push to the `main` branch.
2. In GitHub repository settings, open **Pages**.
3. Set **Source** to **GitHub Actions**.
4. Run or wait for the **Deploy to GitHub Pages** workflow.

## Updating illustrative activity images

The four activity image slots use local portrait PNG files (4:5 aspect ratio) in
`public/images/activities/`. Replace those files to update the images, and edit
the matching title, alt text, and description entries in `src/data/content.ts`.
Keep the visuals generic and clearly illustrative; they are not evidence of
any person's activities.
