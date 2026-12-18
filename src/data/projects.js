// Single source of truth for the project cards.
//
// `live: true` renders the real site inside a scaled-down iframe.
// Only enable it for sites that allow being framed: a site that sends
// `X-Frame-Options: DENY/SAMEORIGIN` or a restrictive CSP `frame-ancestors`
// shows up as a blank/error box, and the browser gives JS no way to detect it.
// Those keep `img` as a static fallback. `liveOrigins` limits the live
// preview to the portfolio origins a site allows (falls back to `img`).
export const projects = [
  {
    key: "nexatrix",
    link: "https://www.nexatrix.site/",
    // Optional: page shown in the live preview when it differs from `link`.
    previewUrl: "https://www.nexatrix.site/discover",
    img: null,
    live: true,
    featured: true,
  },
  {
    key: "yummy",
    link: "https://www.yummyuy.com/",
    img: "/images/Yummy.png",
    // yummyuy.com only allows framing from itself and these portfolio origins
    // (CSP frame-ancestors). Anywhere else (e.g. localhost) show `img` instead.
    live: true,
    liveOrigins: [
      "https://sebastianbhd.github.io",
      "https://sebastian-britos-portfolio.vercel.app",
    ],
    featured: true,
  },
  {
    key: "interactiveStreaming",
    link: "https://interactive-streaming-green.vercel.app/",
    img: null,
    // The camera can't start inside the preview iframe: it shows the catalog.
    live: true,
  },
  {
    key: "motionPuppet",
    link: "https://motion-puppet.vercel.app/",
    img: null,
    // The camera can't start inside the preview iframe: it shows the idle app.
    live: true,
  },
  {
    key: "scoutUsMarketing",
    link: "https://scoutuscollege.com/",
    img: "/images/ScoutUsCollege.png",
    live: true,
    featured: true,
  },
  {
    key: "scoutUsApp",
    link: "https://scoutuscollege.com/colleges",
    img: "/images/ScoutUsCollegeApp.png",
    // Redirects to a page with X-Frame-Options: DENY.
    live: false,
  },
  {
    key: "oneplify",
    link: "https://www.oneplify.com/",
    img: "/images/Oneplify.png",
    live: true,
  },
  {
    key: "coffeePage",
    link: "https://sebastianbhd.github.io/coffeepage/",
    img: "/images/CoffeePage.png",
    live: true,
  },
  {
    key: "quePinta",
    link: "https://webir-peliculas.vercel.app/",
    img: "/images/QuePinta.png",
    live: true,
  },
];
