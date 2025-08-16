import { useFormStatus } from "react-dom";
import Spinner from "./Spinner";

type Props = {
  isRtl: boolean;
  button: string;
};

const SubmitButton = ({ isRtl, button }: Props) => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className={`absolute top-1/2 -translate-y-1/2 rounded-lg bg-[#4B2615] px-6 py-2 text-sm font-medium hover:bg-[#3b1f14] ${
        isRtl ? "left-1" : "right-1"
      } ${pending ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
      disabled={pending}
    >
      {pending ? <Spinner /> : button}
    </button>
  );
};

export default SubmitButton;
