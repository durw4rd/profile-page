# Michal Fasanek: personal profile page

One static page with my profile, resume and a few projects. Plain HTML, CSS and a little JavaScript: no dependencies and nothing to build.

Live at https://profile.michalfasanek.cz

## Files

```
site/
  index.html      all the content
  css/main.css    all the styling and animations
  js/main.js      sticky menu and skill bars
  images/
```

## Preview

Open `site/index.html` in a browser.

## Edit

- **Text:** everything is in `site/index.html`.
- **Skills:** `data-level` sets the length of the bar, from 1 to 3.
- **CV:** change the Dropbox link, or put a PDF in `site/` and link to its file name.
- **New project:** copy one `<li class="project">` block. Screenshots are square WebP files, 644 px wide.
- **Animations:** animate only `transform` and `opacity`, which browsers handle smoothly. The comment above `.tiles` in the CSS explains the one exception.

## Publish (Endora)

1. Log in to MyEndora at https://admin.endora.cz and open the hosting detail.
2. Open **FTP a soubory**. Use the web file manager, or find the login for an FTP client such as FileZilla under **FTP účty**.
3. Find the folder for this subdomain. It is the one that holds the current `index.html`, next to `css`, `js` and `images`.
4. Upload the **contents** of `site/` there, not the `site` folder itself, and overwrite `index.html`.
5. Check the live page, then delete what the old version left behind: `css/styles.min.css`, `js/main.min.js` and any images that are not in `site/images/`.

To send visitors from `http://` to `https://`, tick **Vynutit přesměrování http:// na https://** in the **SSL certifikát** section.

To roll back, upload `_project/dist` and `_project/app/images/favicon.ico` from the git tag `legacy-2019`. That is the version that was live from 2019.

## Credits

Icons: [Font Awesome Free](https://fontawesome.com), CC BY 4.0.
