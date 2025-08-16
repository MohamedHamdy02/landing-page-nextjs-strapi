import type { NavbarData } from "../types";

type BookButtonProps = {
  navbar: NavbarData;
  onLinkClick?: () => void;
};

const BookButton = ({ navbar, onLinkClick }: BookButtonProps) => {
  const { button } = navbar;

  return (
    <button
      type="button"
      className="cursor-pointer rounded-lg border border-white px-3 py-2.5 font-medium text-white hover:bg-white hover:text-black max-lg:w-full max-lg:text-sm"
      onClick={onLinkClick}
    >
      {button?.name || "Book"}
    </button>
  );
};

export default BookButton;
