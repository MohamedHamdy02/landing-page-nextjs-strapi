type ClientAvatar = {
  url: string;
  width: number;
  height: number;
  alternativeText: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  description: string;
  avatar: ClientAvatar;
};

export type ClientsData = {
  title: string;
  description: string;
  client: Testimonial[];
};
