import { Loader2 } from "lucide-react";

const Spinner = () => {
  return (
    <div className="flex h-full items-center justify-center">
      <Loader2 className="animate-spin" size={20} />
    </div>
  );
};

export default Spinner;
