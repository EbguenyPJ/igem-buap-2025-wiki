export interface Page {
  name?: string;
  title?: string;
  path: string;
  component: React.FC;
  lead: string;
}

export interface Folder {
  name: string;
  folder: Page[];
}

export type PageOrFolder = Page | Folder;
