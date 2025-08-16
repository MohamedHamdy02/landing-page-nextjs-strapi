import { useEffect, type RefObject } from "react";

type Props = { ref: RefObject<HTMLElement | null>; onClose: () => void };

const useClickOutside = ({ ref, onClose }: Props) => {
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, onClose]);
};

export default useClickOutside;
