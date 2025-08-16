type ServiceItem = {
  id: number;
  heading: string;
  subHeading: string;
  description: string | null;
};

export type ServiceData = {
  title: string;
  description: string;
  footer: string;
  service: ServiceItem[];
  backButton: string;
};
