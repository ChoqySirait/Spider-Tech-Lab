/** Action link displayed in the About page profile card. */
export interface AboutActionLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

/** Static profile and education summary displayed on the About page. */
export interface AboutProfile {
  badgeLabel: string;
  pageTitle: string;
  educationPrefix: string;
  institutionName: string;
  educationSuffix: string;
  bio: string;
  actions: {
    primary: AboutActionLink;
    secondary: AboutActionLink;
  };
}

/** Category of technical skills or tools displayed on the About page. */
export interface TechStackCategory {
  category: string;
  items: string[];
}

/** Concise current learning focus item displayed on the homepage. */
export interface CurrentFocusItem {
  title: string;
  description: string;
}
