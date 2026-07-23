export interface Area {
  id: string;
  name: string;
  slug: string;
  description: string;
  postcodePrefixes: string[];
}

export const areas: Area[] = [
  {
    id: "roundhay",
    name: "Roundhay",
    slug: "roundhay",
    description: "Regular garden maintenance, tidy-ups and outdoor improvements across Roundhay.",
    postcodePrefixes: ["LS8"],
  },
  {
    id: "oakwood",
    name: "Oakwood",
    slug: "oakwood",
    description: "Garden care and landscaping services for properties in Oakwood.",
    postcodePrefixes: ["LS8"],
  },
  {
    id: "moortown",
    name: "Moortown",
    slug: "moortown",
    description: "Professional garden services covering Moortown and surrounding streets.",
    postcodePrefixes: ["LS17"],
  },
  {
    id: "alwoodley",
    name: "Alwoodley",
    slug: "alwoodley",
    description: "Comprehensive garden maintenance and improvement in Alwoodley.",
    postcodePrefixes: ["LS17"],
  }
];
