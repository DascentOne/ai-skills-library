export interface Domain {
  id: string;
  domain: string;
  title: string;
  description: string;
  skillCount: number;
}

export interface Skill {
  name: string;
  title: string;
  domain: string;
  domainId: string;
  description: string;
  tags: string[];
  path: string;
  content: string;
  search: {
    name: string;
    title: string;
    tags: string;
    description: string;
    domain: string;
    body: string;
  };
}

export interface Library {
  name: string;
  version: string;
  language: string;
  license: string | null;
  copyright: string | null;
  domains: Domain[];
  skills: Skill[];
}
