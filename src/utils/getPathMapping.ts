import type { Route as FlattenedRoute } from "./flattenPages";
import { flattenPages } from "./flattenPages";

export interface PathInfo {
  title: string;
  lead?: string;
  component: React.FC;
}

export function getPathMapping(): Record<string, PathInfo> {
  const routes: FlattenedRoute[] = flattenPages();
  const mapping: Record<string, PathInfo> = {};
  for (const route of routes) {
    mapping[route.path] = {
      title: route.title,
      lead: route.lead,
      component: route.component,
    };
  }
  return mapping;
}


