import Image from "next/image";
import type { Testimonial } from "./types";

type Props = { testimonial: Testimonial };

const Content = ({ testimonial }: Props) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
      <Image
        src={`${baseUrl}${testimonial.avatar.url}`}
        alt={testimonial.avatar.alternativeText}
        width={374}
        height={374}
        className="h-[374px] w-[374px] object-cover"
      />

      <div className="flex flex-col justify-between max-lg:gap-8">
        <p className="text-xl lg:text-2xl">{testimonial.description}</p>

        <div className="space-y-5">
          <h4 className="text-lg font-semibold lg:text-2xl">
            {testimonial.name}
          </h4>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </div>
  );
};

export default Content;
