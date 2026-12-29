import React from "react";

import CompanyMark from "@/components/CompanyMark";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { ExperienceItem, Props } from "@/interfaces/globalInterfaces";
import experienceData from "@/data/Experience.json";

const experiences: ExperienceItem[] = experienceData;

const WorkExperience: React.FC<Props> = ({ isComp }) => (
    <section className="mx-auto max-w-content px-6 py-12 text-white">
        <Reveal>
            <h2 className="mb-6 text-3xl font-bold">Work Experience</h2>
        </Reveal>
        <div className="flex flex-col gap-4">
            {experiences.map((job, index) => (
                <Reveal key={job.id.toString()} className={`grid gap-2 ${isComp ? "grid-cols-[210px_1fr] gap-5" : "grid-cols-1"}`}>
                    <p className={`text-sm text-muted ${isComp ? "pt-6" : ""}`}>{job.duration}</p>
                    <SpotlightCard>
                        <div className="flex items-start gap-3">
                            <CompanyMark {...job.logo} />
                            <div>
                                <h3 className="font-semibold">{job.position}</h3>
                                <p className="font-semibold text-accent">{job.company}</p>
                                <p className="text-sm text-muted">{job.project !== "-" && `Project: ${job.project} · `}{job.location}</p>
                            </div>
                        </div>
                        <details open={index === 0} className="mt-3">
                            <summary className="cursor-pointer text-sm">Key achievements</summary>
                            <ul className="ml-5 mt-2 list-disc text-sm text-muted">
                                {job.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                            </ul>
                        </details>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {job.technologies.map((technology) => (
                                <span key={technology} className="rounded-full border border-line px-3 py-0.5 text-xs">{technology}</span>
                            ))}
                        </div>
                    </SpotlightCard>
                </Reveal>
            ))}
        </div>
    </section>
);

export default WorkExperience;
