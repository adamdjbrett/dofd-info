[![Deploy to xmit](https://github.com/adamdjbrett/dofd-info/actions/workflows/xmit-deploy.yml/badge.svg?branch=main)](https://github.com/adamdjbrett/dofd-info/actions/workflows/xmit-deploy.yml)
# Adam Lists Links

Developer : [Adam Dj Brett](https://adamdjbrett.com)

For Link Lists

Mobile Test

![Adam Dj Brett Link Lists](mobile.png)

Desktop Test

![Adam Dj Brett Link Lists](mobile.png)

### First Setup

Open `_data/metadata.js`

the metadata files is for socialcard, meta tags, and SEO. open `_data/metadata.js` and insert title description and others for SEO.

### Configuration Navbar and Footer

To setup your navbar menu and icon on footer , you can open `_data/config.yaml`

Use fontawesome icon - https://fontawesome.com/search

copy paste icon in to icon menu.

example: `fa-solid fa-envelope`

### Link Lists

To update link list , open `content/index.md`

### Content Image

if you want to add image in to your content article , you can upload your image or media file in to `content/images`

and insert image in to your post or frontmatter, example :

`image: /images/myphoto.png`


### Development and builds

Use Node.js 24 (`nvm use`) and npm 11.14 or newer.

```sh
npm ci
npm run dev
```

`npm run build` writes the production site to `_site`. `npm test` checks
page output, copied images, redirects, the feed, and draft validation.
`npm run benchmark` prints Eleventy build timings.

Eleventy is pinned to `4.0.0-alpha.10`; commit `package-lock.json` with dependency
changes so local and deployment installs use the same versions. This is a
prerelease, so test future upgrades before deploying.

Images are copied unchanged from `content/images` and `public`. Supply optimized
WebP images yourself; builds do not download or convert images and require no
native image libraries. The archived `oldbackup` site is not part of this build.

Thanks to [xmit.co](https://xmit.co) for hosting.
