import { ChevronLeft, ChevronRight } from "lucide-react";

type NavigationButtonProps = {
  direction: "prev" | "next";
  className?: string;
  iconClassName?: string;
  size?: number;
};

const NavigationButton = ({
  direction,
  className = "",
  iconClassName = "",
  size = 22,
}: NavigationButtonProps) => {
  const baseClasses =
    "hidden absolute top-1/2 z-10 h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center lg:flex";
  const positionClasses = direction === "prev" ? "-left-16" : "-right-16";
  const combinedClasses = `${baseClasses} ${positionClasses} ${className}`;

  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;

  return (
    <button className={combinedClasses}>
      <Icon size={size} className={`hover:text-[#4B2615] ${iconClassName}`} />
    </button>
  );
};

export default NavigationButton;
