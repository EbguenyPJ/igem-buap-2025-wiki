import { pages } from "@/pages";
import { Folder, PageOrFolder } from "@/types/page-folder";

export interface Route {
  name: string;
  path: string;
  title: string;
  component: React.FC;
  lead?: string;
}

function isFolder(item: PageOrFolder): item is Folder {
  return "folder" in item && Array.isArray(item.folder);
}

export const flattenPages = (): Route[] => {
  const routes: Route[] = [];

  const traverse = (items: PageOrFolder[]) => {
    for (const item of items) {
      if (isFolder(item)) {
        traverse(item.folder);
      } else {
        routes.push({
          name: item.name,
          path: item.path,
          title: item.title,
          component: item.component,
          lead: item.lead,
        });
      }
    }
  };

  traverse(pages);
  return routes;
};
