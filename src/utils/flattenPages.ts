import { pages } from "@/pages";

export interface Route {
  name?: string;
  path: string;
  title: string;
  component: React.FC;
  lead: string | undefined;
}

export const flattenPages = (): Route[] => {
  const routes: Route[] = [];

  const traverse = (items: typeof pages) => {
    for (const item of items) {
      if ("folder" in item && Array.isArray(item.folder)) {
        traverse(item.folder);
      } else if ("path" in item && item.path && item.component) {
        routes.push({
          path: item.path,
          title: item.title ?? "Untitled",
          component: item.component,
          lead: item.lead,
        });
      }
    }
  };

  traverse(pages);
  return routes;
};
