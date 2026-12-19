import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "../../../config";
import Loader from "../../utils/Status/Loader";
import ErrorFallback from "../../utils/Status/ErrorFallback";
import "./zones.css";
import ZoneFotter from "../../../assets/zones/Zones_footer_badge.png";
import { Link } from "react-router-dom";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Pagination, Autoplay, Navigation } from "swiper/modules";

export default function Zone() {
  const {
    data: zones = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["zones-launches"],
    queryFn: async () => {
      const data = await fetchJson("/projects/zones-launches");
      if (!Array.isArray(data)) return data?.data || [];
      const allZones = data.flatMap((item) => item.zones || []);
      // Active zones, one card per title with a project count.
      return allZones
        .filter((zone) => zone && zone.active !== false)
        .filter((zone, index, self) => index === self.findIndex((z) => z.title === zone.title))
        .map((zone) => ({
          ...zone,
          image: Array.isArray(zone.image) ? zone.image[0] : zone.image,
          count: allZones.filter((z) => z?.title === zone.title).length,
        }));
    },
  });

  return (
    <div className="md:py-26 py-16 md:mx-10 mx-1" id="zones">
      <h1 className="md:text-5xl text-3xl value august w-fit mx-auto">
        {" "}
        Browse by zones
      </h1>
      <h1 className="text-center mt-1 value_title md:text-[15px] text-xs ">
        Browse tranding projects in popular zones
      </h1>

      <div className="mt-8 md:w-11/12 mx-auto overflow-hidden">
        {isLoading ? (
          <Loader label="Loading zones..." />
        ) : isError ? (
          <ErrorFallback
            title="Couldn't load zones"
            message={error?.message}
            onRetry={() => refetch()}
            retrying={isFetching}
          />
        ) : zones.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-400 august">
              Coming Soon
            </h2>
            <p className="text-gray-500 mt-2">
              Exciting zones will be available soon!
            </p>
          </div>
        ) : (
          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            centeredSlides={false}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
              dynamicMainBullets: 3,
            }}
            navigation={true}
            breakpoints={{
              360: {
                slidesPerView: 1.5,
                spaceBetween: 10,
                centeredSlides: true,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 15,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 5,
                spaceBetween: 20,
              },
            }}
            modules={[Pagination, Autoplay, Navigation]}
            className="mySwiper zones-swiper"
            style={{ paddingBottom: "60px" }}
          >
            {zones.map((zone, index) => {
              return (
                <SwiperSlide key={index}>
                  <Link
                    to={`/zones/${zone.title.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    <div className="w-56 mx-auto rounded-xl overflow-hidden bg-white shadow-lg transition-transform hover:scale-105">
                      {/* Image Section */}
                      <div
                        className="h-68 bg-cover bg-center"
                        style={{ backgroundImage: `url(${zone.image})` }}
                      />
                      {/* Details Section */}
                      <div className="p-3 bg-white">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h1 className="august font-bold value text-base">
                            {zone.title}
                          </h1>
                          <span className="inline-flex items-center px-2  rounded-full text-xs font-semibold bg-purple-600 text-white">
                            {zone.count}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}
      </div>

      {/* View All Zones Button */}
      {/* {zones && zones.length > 0 && (
        <div className="text-center mt-8">
          <Link
            to="/zones"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-red-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            View All Zones
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      )} */}
    </div>
  );
}
