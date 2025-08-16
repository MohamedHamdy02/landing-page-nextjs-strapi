import { Facebook, Plus, Twitter } from "lucide-react";
import type { FooterData } from "./types";

type Props = {
  footer: FooterData;
};

const getSocialIcon = (iconName: string) => {
  switch (iconName) {
    case "Twitter":
      return Twitter;
    case "Facebook":
      return Facebook;
    case "Plus":
      return Plus;
    default:
      return Twitter;
  }
};

const Contact = ({ footer }: Props) => {
  return (
    <div className="flex items-center gap-4">
      <span className="max-lg:text-sm">{footer?.contact}</span>
      {footer?.social?.map((socialItem) => {
        const IconComponent = getSocialIcon(socialItem.icon);
        return (
          <a
            key={socialItem.id}
            href={socialItem.url}
            aria-label={socialItem.icon}
          >
            <IconComponent
              size={18}
              fill="#fff"
              className="max-lg:h-4 max-lg:w-4"
            />
          </a>
        );
      })}
    </div>
  );
};

export default Contact;
