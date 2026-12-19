const APP_NAME = "FoodBridge AI";

/** Meta tags for a route's head(): title, description and their social twins. */
export function pageMeta(title: string, description: string) {
  const fullTitle = title === APP_NAME ? title : `${title} · ${APP_NAME}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
