# Sonda Studios: coming-soon holding page

This branch (`holding`) holds only the temporary holding page shown on sondastudios.com while the new site is built.

- `coming-soon/` is the page itself: plain HTML, no build step.
- `netlify.toml` tells Netlify to publish that folder as-is.
- The full Vue + Storyblok site lives on `main`, untouched. Switching Netlify's production branch back to `main` restores it.
