/** Verified identity, assets, and contact details supplied by Nasim Akbari. */
export const site = {
  name: "Nasim Akbari",
  professionalTitle: "Product Designer & AI-Powered Web Creator",
  url: "https://nasim-akbari.vercel.app",
  portrait: {
    src: "/images/prof.png", width: 1086, height: 1448,
    video: {
      src: "/images/movie-portrait-packed-forward.mp4",
      reverseSrc: "/images/movie-portrait-packed-reverse.mp4",
      poster: "/images/movie-portfolio-poster.png",
      lastPoster: "/images/movie-portfolio-last-frame.png",
    },
  },
  cv: "/Nasim-Akbari-CV.pdf",
  profile: "https://talents.xgen.design/#nasim-akbari",
  certificate: "https://xgen.design/certificate/XGA-UIHack-2-2025-C302-8319/",
  contact: {
    email: "akbari.nassim@gmail.com",
    phone: "+98 918 997 7130",
    phoneHref: "tel:+989189977130",
    linkedin: "https://www.linkedin.com/in/nasimakbari-uiux",
  },
};

export const portfolioPaths = {
  home: { en: "/", fa: "/fa" },
  work: { en: "/work", fa: "/fa/work" },
} as const;

export const studioPlatform = {
  video: "/images/walkthrough-web.mp4",
  poster: "/images/studio-platform-poster.webp",
  width: 1280,
  height: 800,
};

/** Paths verified against the uploaded originals in public/images. */
export const projects = [
  {
    id: "beatpass",
    name: "BeatPass",
    image: "/images/beatpass.png",
    href: "https://www.behance.net/gallery/235854753/BeatPass-Music-Ticketing-UXUI-Case-Study",
  },
  {
    id: "ecogold",
    name: "EcoGold",
    image: "/images/ecogold.png",
    href: "https://www.behance.net/gallery/236959891/EcoGold-Smart-Investment-Web-App",
  },
  {
    id: "shipply",
    name: "Shipply",
    image: "/images/shipply.png",
    href: "https://www.behance.net/gallery/237315851/Cargo-Delivery-App",
  },
] as const;
