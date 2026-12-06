/** Supported portfolio project categories. */
export type ProjectCategory =
  | 'Cybersecurity & AI'
  | 'UI/UX & Product Design'
  | 'Fullstack & Systems';

/** Available category filter options on the portfolio page. */
export type ProjectCategoryFilter = 'All' | ProjectCategory;

/** External link target type for a portfolio project. */
export type ProjectLinkType = 'github' | 'figma' | 'none';

/** Structure representing a single portfolio project entry. */
export interface ProjectItem {
  id: number;
  title: string;
  category: ProjectCategory;
  description: string;
  fullDetail: string;
  impact: string;
  image: string;
  tags: string[];
  linkType: ProjectLinkType;
  githubUrl?: string;
  figmaUrl?: string;
}
