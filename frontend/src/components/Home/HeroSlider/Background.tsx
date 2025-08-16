import Image from "next/image";
import type { SliderData } from "./types";

type Props = {
  isVideo: boolean;
  slider: SliderData;
  baseUrl: string;
};

const Background = ({ isVideo, slider, baseUrl }: Props) => {
  return (
    <>
      {isVideo ? (
        <video
          id={`hero-video-${slider.id}`}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
        >
          <source
            src={`${baseUrl}${slider.cover.url}`}
            type={slider.cover.mime}
          />
        </video>
      ) : (
        <Image
          src={`${baseUrl}${slider.cover.url}`}
          alt={slider.cover.alternativeText}
          fill
          priority
          sizes="100vw"
          className="object-cover transition-opacity duration-1000"
        />
      )}
    </>
  );
};

export default Background;
