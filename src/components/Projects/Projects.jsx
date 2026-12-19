import React, { useState } from "react";
import Banner from "../utils/HeroBanner/Banner";
import BannerImg from "../../assets/Projects/12.jpg";
import Overview from "./Overview";
import Amenities from "./Amenities";
import Highlights from "./Highlights";
import Location from "./Location";
import Floor_Plans from "./Floor_Plans";
import About from "./About";
import { Link, useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "../../config";
import { projectSlug } from "./ProjectsList";
import Loader from "../utils/Status/Loader";
import ErrorFallback from "../utils/Status/ErrorFallback";
import ErrorBoundary from "../utils/Status/ErrorBoundary";
import { Gallary } from "./Gallary";
import EnquiryModal from "./EnquiryModal";

export default function Projects() {
  const location = useLocation();
  const { id } = useParams();
  const stateProject = location.state?.project;
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  // Direct visits / refreshes have no router state: look the project up by slug.
  const {
    data: fetchedProject,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["project-by-slug", id],
    enabled: !stateProject,
    queryFn: async () => {
      const list = await fetchJson("/projects");
      return (Array.isArray(list) ? list : []).find((p) => projectSlug(p) === id) || null;
    },
  });

  const project = stateProject || fetchedProject;

  if (!stateProject && isLoading)
    return <Loader className="min-h-[60vh]" label="Loading project..." />;
  if (!stateProject && isError)
    return (
      <ErrorFallback
        className="min-h-[60vh]"
        title="Couldn't load this project"
        message={error?.message}
        onRetry={() => refetch()}
        retrying={isFetching}
      />
    );
  if (!project)
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h2 className="august value text-3xl">Project not found</h2>
        <p className="text-gray-500">It may have been removed or the link is wrong.</p>
        <Link to="/projects" className="btn CTA rounded-lg text-sm">
          View all projects
        </Link>
      </div>
    );

  const hero = project.hero || {};
  const projectName = project.project?.project_name;
  const overview = project.overview || {};
  // Shown as text (Banner renders array values without the counter animation).
  const stat = (v) => [typeof v === "string" && v.trim() ? v.trim() : "TBA"];
  const Data = [
    { title: "Price Range", value: stat(hero.price_range), suffix: "" },
    {
      title: "Configuration",
      value: stat((hero.configurations || []).map((c) => c.bhk).filter(Boolean).join(", ")),
      suffix: "",
    },
    { title: "Land Area", value: stat(hero.land_area), suffix: "" },
    { title: "Possession", value: stat(hero.possession_date), suffix: "" },
  ];

  // Each section is isolated so incomplete data in one doesn't blank the page.
  const section = (name, node) => <ErrorBoundary name={name} fallback={null}>{node}</ErrorBoundary>;

  return (
    <>
      {section("Banner", <Banner data={Data} search={false} img={hero.hero_images?.[0] || BannerImg} badge={true} details={overview} />)}
      {section(
        "Overview",
        <Overview
          project={{ ...overview, overview_gallery_images: overview.overview_gallery_images || [] }}
          logo={project.project?.project_logo?.[0]}
          projectName={projectName}
          projectData={hero}
        />,
      )}
      {section("Amenities", <Amenities project={project.amenities || []} />)}
      {section("Highlights", <Highlights projectName={projectName} project={project.highlights?.length ? project.highlights : undefined} />)}
      {section("Location", <Location project={project.location_advantage || {}} />)}
      {section("FloorPlans", <Floor_Plans projectName={projectName} project={project.layout_and_floorplan || {}} onDownloadClick={() => setIsEnquiryOpen(true)} />)}
      {section("Gallery", <Gallary project={overview.overview_gallery_images?.length ? overview.overview_gallery_images : undefined} />)}
      {section("About", <About project={project.about || {}} />)}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        project={hero}
        logo={project.project?.project_logo?.[0]}
      />
    </>
  );
}
