export const social = [
  { url: "https://www.facebook.com/vtphhh", name: "facebook" },
  { url: "https://www.instagram.com/vt.phh/", name: "instagram" },
] as const satisfies { url: string; name: "facebook" | "instagram" }[];
