import { useRouter } from "next/navigation";
import Image from "next/image";
import type { SliderData } from "./types";

type Props = {
  slider: SliderData;
  baseUrl: string;
};

const Content = ({ slider, baseUrl }: Props) => {
  const router = useRouter();
  return (
    <div className="relative z-20 container flex h-full items-center max-lg:flex-wrap">
      <div className="flex items-center justify-between gap-8 max-lg:flex-wrap lg:gap-[76px]">
        <div className="text-white">
          <div className="mb-8 space-y-8 lg:mb-[66px] lg:space-y-[35px]">
            <h1 className="text-3xl font-bold lg:text-[40px]">
              {slider.title}
            </h1>
            <p className="font-medium lg:text-lg">{slider.description}</p>
          </div>
          <button
            onClick={() => router.push(slider.button.url)}
            className="cursor-pointer rounded-xl bg-white px-[35px] py-[17px] font-medium text-[#4B2615] hover:bg-[#4B2615] hover:text-white lg:text-lg"
          >
            {slider.button.name}
          </button>
        </div>

        <div className="relative h-[374px] w-full max-w-[374px] shrink-0 overflow-hidden bg-[#643F2E]">
          <Image
            src={`${baseUrl}${slider.avatar.url}`}
            alt={slider.avatar.alternativeText}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 374px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Content;
