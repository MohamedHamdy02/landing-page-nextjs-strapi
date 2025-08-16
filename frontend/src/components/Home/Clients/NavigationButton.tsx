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
  size = 24,
}: NavigationButtonProps) => {
  const baseClasses =
    "flex h-12 w-12 items-center justify-center rounded-full cursor-pointer lg:h-[67px] lg:w-[67px]";
  const combinedClasses = `${baseClasses} ${className}`;
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;

  return (
    <button className={combinedClasses}>
      <Icon size={size} className={iconClassName} />
    </button>
  );
};

export default NavigationButton;
