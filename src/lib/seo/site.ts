// one place for everything the metadata, sitemap, robots and JSON-LD read from.
// the domain here has to match the CNAME file, otherwise canonical urls lie.
export const siteUrl = "https://www.prabhatbhusal.com.np";

export const siteName = "Prabhat Bhusal";

export const siteTitle =
  "Prabhat Bhusal | Full-Stack Developer & Game/VR Developer";

export const siteDescription =
  "Prabhat Bhusal builds full-stack web applications, games, VR experiences and geospatial tools in Kathmandu, Nepal. Explore his projects and technical writing.";

export const siteLocale = "en_US";

// regenerate with `npm run og` after changing the wording in scripts/generate-og.mjs
export const ogImage = {
  url: "/og.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Prabhat Bhusal — Full-Stack Developer & Game/VR Developer",
};

export const author = {
  name: "Prabhat Bhusal",
  jobTitle: "Full-Stack Developer & Game/VR Developer",
  email: "prabhatbhusal777@gmail.com",
  location: "Kathmandu, Nepal",
  // profiles google uses to tie the site to a real person
  sameAs: [
    "https://github.com/prabhatbhusal",
    "https://www.linkedin.com/in/prabhat-bhusal-302672322/",
    "https://sketchfab.com/bhusalprabhat",
    "https://www.artstation.com/prabhatbhusal",
  ],
};

export const siteKeywords = [
  "Prabhat Bhusal",
  "full-stack developer",
  "PostGIS",
  "GIS",
  "game developer",
  "VR developer",
  "3D artist",
  "Blender",
  "3D modelling",
  "low poly props",
  "virtual tours",
  "Gaussian splatting",
  "LiDAR",
  "point clouds",
  "digital twin",
  "three.js developer",
  "RCAAS",
  "Unity developer",
  "Unreal Engine developer",
  "gameplay programmer",
  "game developer Nepal",
  "Kathmandu",
];

/** absolute url for a site-relative path — sitemap, og tags and JSON-LD all need one */
export const absoluteUrl = (path = "/") =>
  path === "/" ? siteUrl : `${siteUrl}${path}`;

/** the repo the blog admin commits posts into. pushing to the branch
 *  triggers the pages workflow, which rebuilds and deploys the site */
export const repo = {
  owner: "prabhatbhusal",
  name: "Portfolio",
  branch: "main",
};
