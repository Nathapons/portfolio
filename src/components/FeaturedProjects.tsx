import React from "react";
import { Link } from "react-router-dom";

import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import ProjectIllustration from "@/components/ProjectIllustration";
import { ProjectItem, Props } from "@/interfaces/globalInterfaces";
import { ROUTES, projectPath } from "@/routes";
import projectData from "@/data/ProjectData.json";

const FEATURED_COUNT = 3;
const MAX_TAGS = 3;
const featured = (projectData as ProjectItem[]).slice(0, FEATURED_COUNT);

const FeaturedProjects: React.FC<Props> = ({ isComp }) => (
    <section className="mx-auto max-w-content px-6 py-12 text-white">
        <Reveal className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-3xl font-bold">Featured projects</h2>
            <Link to={ROUTES.projects} className="text-accent">View all →</Link>
        </Reveal>
        <div className={`grid gap-4 ${isComp ? "grid-cols-3" : "grid-cols-1"}`}>
            {featured.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.1}>
                    <Link to={projectPath(project.id)} className="block h-full hover:text-white">
                        <SpotlightCard>
                            <div className="mb-4 aspect-[16/10] overflow-hidden rounded-xl">
                                {project.image
                                    ? <img src={project.image} alt="" className="h-full w-full object-cover" />
                                    : <ProjectIllustration theme={project.theme} />}
                            </div>
                            <h3 className="mb-2 font-semibold">{project.title}</h3>
                            <p className="mb-3 text-sm text-muted">{project.subtitle}</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.slice(0, MAX_TAGS).map((tag) => (
                                    <span key={tag} className="rounded-full border border-line px-3 py-0.5 text-xs">{tag}</span>
                                ))}
                            </div>
                        </SpotlightCard>
                    </Link>
                </Reveal>
            ))}
        </div>
    </section>
);

export default FeaturedProjects;
