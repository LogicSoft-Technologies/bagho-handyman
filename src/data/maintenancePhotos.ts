/**
 * Add photos to public/images/maintenance and update this list.
 * CSS object-position controls the crop, e.g. "35% center".
 * Sources are Pexels stock photos used under https://www.pexels.com/license/.
 */
export const maintenancePhotos = [
  {
    src: "/images/maintenance/hardware-pexels.webp",
    alt: "A handyman fitting a window frame with a drill",
    position: "45% center",
    title: "Hardware & repairs",
    description: "From loose hardware to small repairs, we help get the details working again.",
    source: "https://www.pexels.com/photo/handyman-installing-window-frame-with-drill-in-house-5691544/",
  },
  {
    src: "/images/maintenance/painting-pexels.webp",
    alt: "A painter rolling a finish onto an interior wall",
    position: "55% center",
    title: "Interior refreshes",
    description: "Give walls, trim and living spaces a clean, carefully finished look.",
    source: "https://www.pexels.com/photo/man-painting-the-wall-6474471/",
  },
  {
    src: "/images/maintenance/plumbing-pexels.webp",
    alt: "A plumber fitting metal pipes by hand",
    position: "center center",
    title: "Plumbing upkeep",
    description: "Get help with minor plumbing repairs and everyday fixture replacements.",
    source: "https://www.pexels.com/photo/plumber-installs-pipe-fittings-6419128/",
  },
] as const;
