export function servicePhoto(slug: string) {
  const extension = slug === "wash" ? "png" : "webp";
  return `/assets/services/${slug}-hero.${extension}`;
}

export function photoPosition(slug: string) {
  if (slug === "aircon-wall" || slug === "kitchen") return "50% 15%";
  if (slug === "akiya") return "25% 62%";
  if (slug === "house") return "50% 58%";
  return "50% 50%";
}
