import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card } from "flowbite-react";
import { FaIndianRupeeSign, FaLocationCrosshairs } from "react-icons/fa6";
import { HiLocationMarker } from "react-icons/hi";
import { BiLandscape } from "react-icons/bi";
import { SiDatev } from "react-icons/si";

import { fetchJson } from "../../config";
import Loader from "../utils/Status/Loader";
import ErrorFallback from "../utils/Status/ErrorFallback";
import placeholder from "../../assets/Projects/12.jpg";

export const projectSlug = (project) =>
  (project?.project?.project_name || project?._id || "")
    .trim()
    .split(/\s+/)
    .join("-");

export default function ProjectsList() {
  const navigate = useNavigate();
  const path = useLocation().pathname.split("/")[2];

  const {
    data: projects = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["projects-list"],
    queryFn: async () => {
      const data = await fetchJson("/projects");
      return Array.isArray(data) ? data : [];
    },
  });

  if (isLoading) return <Loader className="min-h-[60vh]" label="Loading projects..." />;
  if (isError)
    return (
      <ErrorFallback
        className="min-h-[60vh]"
        title="Couldn't load projects"
        message={error?.message}
        onRetry={() => refetch()}
        retrying={isFetching}
      />
    );
  if (projects.length === 0)
    return (
      <p className="min-h-[40vh] py-20 text-center value_title">
        No projects listed yet. Please check back soon.
      </p>
    );

  // Format zone name for display
  const zoneName =
    path && path !== "projects"
      ? path.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
      : null;

  return (
    <div className="container mx-auto py-10 px-10">
      <div className="text-center mb-8">
        {zoneName ? (
          <>
            <Link
              to="/zones"
              className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium mb-4"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to All Zones
            </Link>
            <h1 className="text-3xl font-extrabold tracking-tight value august w-fit mx-auto text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-red-600">
              {zoneName}
            </h1>
            <p className="text-slate-600 mt-2">Explore projects in this zone</p>
          </>
        ) : (
          <h1 className="text-3xl font-extrabold tracking-tight value august w-fit mx-auto">
            Our Projects
          </h1>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {projects
          .filter((project) => {
            if (!path || path === "projects") return true;
            return project.zones?.some(
              (zone) => (zone?.title || "").replace(/\s+/g, "_").toLowerCase() === path,
            );
          })
          .map((project) => {
            return (
              <div
                key={project._id || project.id}
                className="bg-white backdrop-blur-sm rounded-xl p-2 w-11/12 md:mx-auto text-main cursor-pointer"
                onClick={() =>
                  navigate(`/projects/${projectSlug(project)}`, {
                    state: { project },
                  })
                }
              >
                <img
                  src={project.hero?.hero_images?.[0] || placeholder}
                  alt=""
                  className="rounded-xl h-56 lg:h-56  w-full object-cover"
                />
                <div className=" p-2">
                  <p className="px-3 py-1 absolute top-5 start-5 CTA rounded-full w-fit text-xs uppercase">
                    {project.type || "sale"}
                  </p>
                  <div className="flex justify-between items-center mt-3">
                    <h2 className="font-semibold text-sm md:text-base ">
                      {project.project?.project_name || "Untitled project"}
                    </h2>
                    <span className="text font-bold flex items-center">
                      <FaIndianRupeeSign />{" "}
                      {project.hero?.price_range || "On request"}
                    </span>
                  </div>
                  <p className="text-main text-xs flex mt-2 items-center ">
                    <FaLocationCrosshairs className="size-4 mr-1" />
                    {project.overview?.overview_title || "Location TBA"}
                  </p>
                  <div className="flex gap-3 mt-2">
                    <p className="text-xs  border-r-1 border-gray-400 pr-2 flex justify-center items-center">
                      {/* <BiLandscape /> */}
                      {project.hero?.land_area || "Area TBA"}
                    </p>
                    <p className="text-xs  border-r-1 border-gray-400 pr-2 flex justify-center items-center">
                      {/* <SiDatev /> */}
                      {project.hero?.possession_date || "Possession TBA"}
                    </p>
                    <p className="text-xs  border-r-1 border-gray-400 pr-2 flex justify-center items-center">
                      {/* <BiLandscape /> */}
                      {(project.hero?.configurations || [])
                        .map((config) => config.bhk)
                        .join(", ") || "Config TBA"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
