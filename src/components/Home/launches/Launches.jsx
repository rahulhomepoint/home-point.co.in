import React, { useState, useEffect, useRef } from "react";
import "./launches.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
// import 'swiper/css/pagination';
import p_12 from "../../../assets/launches/12.jpg";
import p_13 from "../../../assets/launches/13.jpg";
import p_14 from "../../../assets/launches/14.jpg";

import location from "../../../assets/Icons/Location_Icon.svg";
import bed from "../../../assets/Icons/Bed_icon.svg";
import bath from "../../../assets/Icons/Bathroom_icon.svg";
import area from "../../../assets/Icons/area_size_icon.svg";
import { useQuery } from "@tanstack/react-query";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { fetchJson } from "../../../config";
import { projectSlug } from "../../Projects/ProjectsList";
import Loader from "../../utils/Status/Loader";
import ErrorFallback from "../../utils/Status/ErrorFallback";

export default function Launches() {
  const swiperRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  // const [launches, setLaunches] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const fetchLaunches = async () => {
    const data = await fetchJson("/projects");
    if (!Array.isArray(data)) return [];
    // Transform data to match expected structure; every field is optional.
    return data.map((item) => ({
      originalData: item,
      slug: projectSlug(item),
      img: item.zones?.[0]?.image?.[0] || item.hero?.hero_images?.[0] || p_12,
      type: item.type || "for sale",
      title: item.project?.project_name || "No Title",
      price: item.hero?.price_range || "On request",
      licon: location,
      location: item.overview?.overview_title || "Unknown",
      icon: [
        { img: bed, title: item.hero?.price_range || "Price on request" },
        { img: bath, title: item.hero?.possession_date || "Possession TBA" },
        { img: area, title: item.hero?.land_area || "Area TBA" },
      ],
    }));
  };

  const {
    data: launches = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["launches"],
    queryFn: fetchLaunches,
  });

  return (
    <div
      className="md:py-26 py-16 md:mx-10  bg-[#571078] md:rounded-2xl"
      id="launches"
    >
      <h1 className="capitalize heading_gradient md:text-5xl text-3xl w-fit mx-auto relative">
        {" "}
        Fresh new launches{" "}
      </h1>
      <h1 className="text-center mt-1 text-white md:text-[15px] text-xs ">
        Browse tranding projects in popular zones
      </h1>
      <div className="mt-10 md:w-10/12  mx-auto relative">
        {isLoading ? (
          <Loader tone="light" label="Loading launches..." />
        ) : isError ? (
          <ErrorFallback
            tone="light"
            title="Couldn't load launches"
            message={error?.message}
            onRetry={() => refetch()}
            retrying={isFetching}
          />
        ) : !launches || launches.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white august">
              Coming Soon
            </h2>
            <p className="text-gray-300 mt-2">
              New launches will be available soon!
            </p>
          </div>
        ) : (
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={10}
            centeredSlides={launches.length > 3}
            loop={launches.length > 3}
            navigation={false}
            pagination={!isDesktop ? { clickable: true } : false}
            autoplay={
              launches.length > 3
                ? {
                    delay: 2200,
                    disableOnInteraction: false,
                  }
                : false
            }
            breakpoints={{
              360: {
                slidesPerView: 1.1,
                spaceBetween: 0,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 2,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 4,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 5,
              },
            }}
            modules={[Autoplay, Navigation, Pagination]}
            className="mySwiper "
          >
            {launches.map((item, index) => (
              <SwiperSlide key={index} className="pb-10">
                <Link
                  to={`/projects/${item.slug}`}
                  state={{ project: item.originalData }}
                >
                  <div className="bg-white backdrop-blur-sm rounded-xl p-2 w-11/12 md:mx-auto text-main ">
                    <img
                      src={item.img}
                      alt=""
                      className="rounded-xl h-56 lg:h-56  w-full object-cover"
                    />
                    <div className=" p-2">
                      <p className="px-3 py-1 absolute top-5 start-5 CTA rounded-full w-fit text-xs uppercase">
                        {item.type}
                      </p>
                      <div className="flex justify-between items-center mt-3">
                        <h2 className="font-semibold text-sm md:text-base ">
                          {item.title}
                        </h2>
                        <span className="text font-bold flex items-center">
                          <FaIndianRupeeSign /> {item.price}
                        </span>
                      </div>
                      <p className="text-main text-xs flex mt-2 items-center ">
                        <img src={item.licon} alt="" className="size-4 mr-1" />
                        {item.location}
                      </p>
                      <div className="flex gap-3 mt-2">
                        {item.icon.map((icon, i) => (
                          <p
                            key={i}
                            className="text-xs  border-r-1 border-gray-400 pr-2 flex justify-center items-center"
                          >
                            {" "}
                            <img
                              src={icon.img}
                              alt=""
                              className="size-4 mr-2"
                            />{" "}
                            {icon.title}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        {isDesktop && !isLoading && !isError && launches.length > 3 && (
          <>
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="swiper-button-prev border-2 border-[#FDB813] after:text-amber-400 "
            >
              {" "}
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="swiper-button-next border-2 border-[#FDB813] after:text-amber-400 "
            >
              {" "}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
