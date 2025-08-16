type SocialLink = {
  id: number;
  url: string;
  social: string;
};

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  avatar: {
    url: string;
    alternativeText?: string;
  };
  social: SocialLink[];
};

export type TeamData = {
  title: string;
  description: string;
  team: TeamMember[];
};
