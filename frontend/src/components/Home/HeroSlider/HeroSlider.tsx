"use client";
import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import SwiperCore from "swiper";
import "swiper/css/effect-fade";
import type { SliderData } from "./types";
import Content from "./Content";
import Background from "./Background";

type HeroSliderProps = {
  sliders: SliderData[];
};

const HeroSlider = ({ sliders }: HeroSliderProps) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
  const swiperRef = useRef<SwiperCore | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleSlideChange = (swiper: SwiperCore) => {
    if (!sliders || !sliders.length) return;

    const currentSlide = sliders[swiper.realIndex];
    const isVideo = currentSlide.cover?.mime?.startsWith("video");

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (isVideo) {
      const videoEl = document.getElementById(
        `hero-video-${currentSlide.id}`,
      ) as HTMLVideoElement | null;

      if (videoEl) {
        videoEl.currentTime = 0;
        videoEl.play();
        videoEl.onended = () => swiper.slideNext();
      }
    } else {
      timeoutRef.current = setTimeout(() => {
        swiper.slideNext();
      }, 3000);
    }
  };

  useEffect(() => {
    const swiperInstance = swiperRef.current;
    if (swiperInstance) handleSlideChange(swiperInstance);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [sliders]);

  if (!sliders?.length) return null;

  return (
    <section className="relative w-full overflow-hidden lg:h-screen">
      <Swiper
        modules={[EffectFade]}
        effect="fade"
        loop={sliders.length > 1}
        slidesPerView={1}
        className="h-full"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          handleSlideChange(swiper);
        }}
        onSlideChange={handleSlideChange}
      >
        {sliders.map((slider) => {
          const isVideo = slider.cover?.mime?.startsWith("video");

          return (
            <SwiperSlide key={slider.id}>
              <div className="relative h-full w-full py-4">
                <Background
                  isVideo={isVideo}
                  slider={slider}
                  baseUrl={baseUrl}
                />

                <div className="bg-hero-gradient absolute inset-0 z-10" />

                <Content slider={slider} baseUrl={baseUrl} />
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default HeroSlider;
