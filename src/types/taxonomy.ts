export type Platform = {
  id: string;
  slug: string;
  name: string;
  colorAccent: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

export type Collection = {
  id: string;
  slug: string;
  name: string;
  description: string;
  tutorialSlugs: string[];
};
