type ImageData = {
  id: number;
  url: string;
  alternativeText: string;
  mime: string;
};

export type SliderData = {
  id: number;
  title: string;
  description: string;
  cover: ImageData;
  avatar: ImageData;
  button: {
    name: string;
    url: string;
  };
};
