import { Search, X } from "lucide-react";

type SearchToggleButtonProps = {
  isOpen: boolean;
  onToggle: () => void;
};

const SearchToggleButton = ({ isOpen, onToggle }: SearchToggleButtonProps) => {
  return (
    <button onClick={onToggle} className="cursor-pointer text-white">
      {isOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
    </button>
  );
};

export default SearchToggleButton;
