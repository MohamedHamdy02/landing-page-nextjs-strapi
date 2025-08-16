"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import useDeviceType from "@/hooks/useDeviceType";
import Content from "./Content";
import NavigationButton from "./NavigationButton";
import type { TeamData } from "./types";

type TeamProps = {
  team?: TeamData;
  deviceType: "mobile" | "desktop";
};

const Team = ({ team, deviceType }: TeamProps) => {
  const device = useDeviceType(deviceType);

  if (!team?.team?.length) return null;

  return (
    <section className="bg-[#F3F3F3] pt-[62px] pb-[38px] lg:pt-[126px] lg:pb-[92px]">
      <div className="container">
        <div className="mb-[38px] space-y-5 text-center lg:mb-[75px]">
          <h3 className="text-3xl font-bold text-[#4B2615] lg:text-[42px]">
            {team?.title}
          </h3>
          <p className="font-medium text-[#1E1E1E] lg:text-lg">
            {team?.description}
          </p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            dir="ltr"
            loop={!!team?.team && team.team.length > 1}
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {team?.team.map((member) => (
              <SwiperSlide key={member.id}>
                <Content member={member} />
              </SwiperSlide>
            ))}
          </Swiper>

          {device === "desktop" && (
            <>
              <NavigationButton
                direction="prev"
                className="swiper-button-prev-custom"
              />
              <NavigationButton
                direction="next"
                className="swiper-button-next-custom"
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Team;
