# High Tide Studios

A professional website for **High Tide Studios** — a broadcast-ready podcast and video production studio in Greystones, Wicklow, Ireland.

## 🎙️ Features

- **Modern React 19** with functional components and hooks
- **Bootstrap 5** for responsive, mobile-first design
- **Framer Motion** animations for smooth page transitions
- **SEO optimized** with route-specific prerendered metadata, Open Graph, and JSON-LD structured data
- **HTTP 404 handling** for unknown routes on Netlify
- **Centralized configuration** in `src/config/site.js` for easy content management
- **Lazy-loaded YouTube embeds** for better performance
- **Booking system** with calendar, package selection, and 10% deposit calculation
- **Optimized images** in WebP format with lazy loading

## 🚀 Quick Start

Use Node.js 22.12 or newer.

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📁 Project Structure

```
src/
├── components/      # Reusable UI components
├── pages/           # Page components (Home, About, Contact, etc.)
├── config/          # Site configuration and SEO settings
├── data/            # Static data (packages, testimonials, team)
├── styles/          # Custom CSS
├── animations/      # Framer Motion animation configs
└── context/         # React context providers
```

## ⚙️ Configuration

All site settings are centralized in `src/config/site.js`:

- **Brand identity** (name, tagline, description)
- **Contact info** (email, phone, address)
- **Social links** (Instagram, YouTube)
- **SEO defaults** (meta descriptions, keywords)
- **Structured data** (JSON-LD for Google)

The production build prerenders every route listed in `public/sitemap.xml` and
generates a noindex `404.html` page. Keep the sitemap's URLs in sync with the
public routes in `src/App.jsx`.

### Contact and booking spam protection

The contact form is temporarily closed by default. After completing the setup
below, set the build environment variable `REACT_APP_CONTACT_FORM_ENABLED=true`
and redeploy to reopen it. The booking form is controlled separately.

Closing the form on the website does **not** prevent direct requests to EmailJS
using previously exposed configuration. Until EmailJS verification is enabled,
disable the affected EmailJS service or templates in the dashboard if you need
to stop those requests; this also interrupts booking emails and confirmations
that use the same service or templates.

The forms require Google reCAPTCHA v2 and EmailJS must enforce it. A checkbox
alone does not protect the EmailJS API. Deployment requires dashboard changes:

1. Register a **reCAPTCHA v2 "I'm not a robot" Checkbox** site with Google for
   the production domain and any development/test domains. Set the build
   environment variable `REACT_APP_RECAPTCHA_SITE_KEY` to its **site key**.
   Never put the secret key in this repository or the browser build. Without a
   site key, both forms deliberately refuse to send.
2. In EmailJS, enable **reCAPTCHA V2 verification** with the corresponding
   secret key in the Settings of **both** templates configured in
   `src/config/email.js`. Protecting the client template too prevents it being
   called directly without verification. Review any other EmailJS templates
   and access settings separately.
3. In the internal template's **Auto-Reply** tab, link the client template.
   In the client template, change `{{{content_html}}}` to
   `{{{client_content_html}}}` and `{{eyebrow_text}}` to
   `{{client_eyebrow_text}}`. Keep its recipient set to `{{from_email}}`.
   The internal template continues to use `{{{content_html}}}` and
   `{{eyebrow_text}}`. EmailJS sends the linked template without a second
   CAPTCHA; the client template's own verification still protects direct calls.
4. Coordinate the deployment and dashboard changes: the old site cannot send
   once verification is enabled, and the new site requires the linked template
   to send confirmations. Test both forms and both received emails, then verify
   that a direct request without a valid token is rejected by each template.
   EmailJS auto-replies use an additional request quota; check Email History
   for delivery failures.

See the EmailJS guides for [CAPTCHA](https://www.emailjs.com/docs/user-guide/adding-captcha-verification/)
and [linked auto-replies](https://www.emailjs.com/docs/user-guide/auto-reply/).

## 📦 Packages & Services

Three production packages are offered:
- **Bronze** (€299) — Audio Foundation
- **Silver** (€399) — Video + Social Clips  
- **Gold** (€749) — Signature Broadcast

## 🎨 Tech Stack

| Technology     | Purpose            |
| -------------- | ------------------ |
| React 19       | UI framework       |
| React Router 7 | Navigation         |
| Bootstrap 5    | CSS framework      |
| Framer Motion  | Animations         |
| PropTypes      | Type checking      |
| Sharp          | Image optimization |

## 📝 License

© 2026 High Tide Studios. All rights reserved.

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
