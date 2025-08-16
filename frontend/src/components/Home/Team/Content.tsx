import Image from "next/image";
import { MessageCircle, Phone, Mail } from "lucide-react";
import type { TeamMember } from "./types";

type ContentProps = { member: TeamMember };

const Content = ({ member }: ContentProps) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";

  const getSocialIcon = (socialType: string) => {
    switch (socialType.toLowerCase()) {
      case "message-circle":
        return <MessageCircle size={18} />;
      case "phone":
        return <Phone size={18} />;
      case "mail":
        return <Mail size={18} />;
      default:
        return <MessageCircle size={18} />;
    }
  };

  return (
    <div className="group overflow-hidden">
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: "269/184" }}
      >
        <Image
          src={`${baseUrl}${member.avatar.url}`}
          alt={member.avatar.alternativeText || member.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-[14px] space-y-2.5 text-center">
        <h5 className="text-[22px] font-medium text-[#4B2615]">
          {member.name}
        </h5>
        <p className="text-sm font-bold text-[#9a9aa9]">{member.role}</p>

        <div className="flex items-center justify-center gap-3">
          {member.social.map((social) => (
            <a
              key={social.id}
              href={social.url}
              className="hover:text-[#4B2615]"
            >
              {getSocialIcon(social.social)}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Content;
