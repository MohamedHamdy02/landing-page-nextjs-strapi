import type { Schema, Struct } from '@strapi/strapi';

export interface FooterFooterLinks extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_links';
  info: {
    displayName: 'Footer Links';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface FooterForm extends Struct.ComponentSchema {
  collectionName: 'components_footer_forms';
  info: {
    displayName: 'Form';
  };
  attributes: {
    button: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
  };
}

export interface FooterSocial extends Struct.ComponentSchema {
  collectionName: 'components_footer_socials';
  info: {
    displayName: 'Social';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<['Twitter', 'Facebook', 'Plus']>;
    url: Schema.Attribute.String;
  };
}

export interface HomeButton extends Struct.ComponentSchema {
  collectionName: 'components_home_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    name: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface HomeClient extends Struct.ComponentSchema {
  collectionName: 'components_home_clients';
  info: {
    displayName: 'Client';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
  };
}

export interface HomeSlider extends Struct.ComponentSchema {
  collectionName: 'components_home_sliders';
  info: {
    displayName: 'Slider';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    button: Schema.Attribute.Component<'home.button', false>;
    cover: Schema.Attribute.Media<'images' | 'videos'>;
    description: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSocial extends Struct.ComponentSchema {
  collectionName: 'components_home_socials';
  info: {
    displayName: 'Social';
  };
  attributes: {
    social: Schema.Attribute.Enumeration<['mail', 'phone', 'message-circle']>;
    url: Schema.Attribute.String;
  };
}

export interface HomeTeam extends Struct.ComponentSchema {
  collectionName: 'components_home_teams';
  info: {
    displayName: 'Team';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
    social: Schema.Attribute.Component<'home.social', true>;
  };
}

export interface NavbarButton extends Struct.ComponentSchema {
  collectionName: 'components_navbar_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    name: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface NavbarLanguage extends Struct.ComponentSchema {
  collectionName: 'components_navbar_languages';
  info: {
    displayName: 'Language';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface NavbarNavLinks extends Struct.ComponentSchema {
  collectionName: 'components_navbar_nav_links';
  info: {
    displayName: 'NavLinks';
  };
  attributes: {
    label: Schema.Attribute.String;
    subLinks: Schema.Attribute.Component<'navbar.sub-links', true>;
    url: Schema.Attribute.String;
  };
}

export interface NavbarSubLinks extends Struct.ComponentSchema {
  collectionName: 'components_navbar_sub_links';
  info: {
    displayName: 'SubLinks';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface ServiceService extends Struct.ComponentSchema {
  collectionName: 'components_service_services';
  info: {
    displayName: 'service';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    subHeading: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'footer.footer-links': FooterFooterLinks;
      'footer.form': FooterForm;
      'footer.social': FooterSocial;
      'home.button': HomeButton;
      'home.client': HomeClient;
      'home.slider': HomeSlider;
      'home.social': HomeSocial;
      'home.team': HomeTeam;
      'navbar.button': NavbarButton;
      'navbar.language': NavbarLanguage;
      'navbar.nav-links': NavbarNavLinks;
      'navbar.sub-links': NavbarSubLinks;
      'service.service': ServiceService;
    }
  }
}
