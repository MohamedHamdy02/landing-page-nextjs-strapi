type FooterForm = {
  placeholder: string;
  button: string;
};

type SocialLink = {
  id: number;
  icon: string;
  url: string;
};

type FooterLink = {
  id: number;
  label: string;
  url: string;
};

export type FooterLocale = {
  footer: {
    form: {
      validation: {
        email: string;
        required: string;
        alreadySubscribed: string;
        success: string;
      };
    };
  };
};

export type FooterData = {
  contact: string;
  copyRight: string;
  form: FooterForm;
  social: SocialLink[];
  footerLinks: FooterLink[];
};
