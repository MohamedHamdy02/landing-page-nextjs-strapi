"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Content from "./Content";
import NavigationButton from "./NavigationButton";
import type { ClientsData } from "./types";

type ClientsProps = { clients: ClientsData; params: { lang: string } };

const Clients = ({ clients, params }: ClientsProps) => {
  const isRtl = params.lang === "ar";

  if (!clients) return null;

  return (
    <section className="bg-[#4B2615] py-[50px] text-white lg:py-[100px]">
      <div className="container">
        <div className="mb-[30px] space-y-5 lg:mb-[65px] lg:space-y-7">
          <h3 className="text-3xl font-bold lg:text-[40px]">{clients.title}</h3>
          <p className="lg:w-[579px] lg:text-lg">{clients.description}</p>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={!!clients.client && clients.client.length > 1}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
        >
          {clients?.client?.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <Content testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={`mt-8 flex gap-[35px] ${isRtl ? "" : "justify-end"}`}>
          <NavigationButton
            direction={isRtl ? "next" : "prev"}
            className="swiper-button-prev-custom bg-[#5d3b2c]"
            iconClassName="text-white"
          />
          <NavigationButton
            direction={isRtl ? "prev" : "next"}
            className="swiper-button-next-custom bg-white"
            iconClassName="text-[#4B2615]"
          />
        </div>
      </div>
    </section>
  );
};

export default Clients;
