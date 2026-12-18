# Jana Amin Portfolio

Open `index.html` in a browser to view the portfolio. The site can also be hosted on any static web host.

## Add certificate images

1. Save your images in `assets/certificates/`, for example `ai-fluency.png`.
2. Open `portfolio-data.js` and find the matching entry in `certificates`.
3. Set its `image` field to the file path, for example

   ```js
   {
     "title": "AI Fluency",
     "issuer": "FlyRank AI, 2026",
     "image": "assets/certificates/ai-fluency.png"
   }
   ```

The gallery displays a placeholder for an empty image field. Images can be opened at a larger size by selecting them. PNG, JPEG and WebP files work in modern browsers.

## Edit the portfolio

- `index.html` contains the introduction, university award, navigation and contact details.
- `portfolio-data.js` contains project and certification entries.
- `styles.css` controls the colors, layout and responsive styles.
- `portfolio.js` displays the project and certificate cards and handles the mobile menu.
- `assets/jana-portrait.png` is the supplied portrait.

The site opens in light mode. Visitors can switch themes using the moon/sun button in the navigation. Their choice is saved in their browser.

## Organize projects and experience

In `portfolio-data.js`, set each project's `category` to `"web"`, `"ml"`, or `"other"`. The project filters update automatically. Add or edit roles in the `experience` list.

The full-width layout and theme colors are in `styles.css` and `design.css`. The interactive filters, theme switch and scroll indicator are in `portfolio.js`.
