import { Menu, X } from "lucide-react";

type Props = {
  isOpen: boolean;
  onToggle: () => void;
};

const MenuToggleButton = ({ isOpen, onToggle }: Props) => {
  return (
    <button
      onClick={onToggle}
      className="cursor-pointer text-white hover:text-gray-300"
    >
      {isOpen ? <X size={20} /> : <Menu size={20} />}
    </button>
  );
};

export default MenuToggleButton;
