import React from "react";
import { EnvironmentOutlined, ClockCircleOutlined } from "@ant-design/icons";

import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { AboutContent, Props } from "@/interfaces/globalInterfaces";
import aboutData from "@/data/About.json";

const about: AboutContent = aboutData;

const About: React.FC<Props> = ({ isComp }) => (
    <section className="mx-auto max-w-content px-6 py-12 text-white">
        <Reveal>
            <h2 className="mb-4 text-3xl font-bold">About Me</h2>
            <p className="mb-2 font-semibold text-accent">{about.headline}</p>
            <p className="mb-6 max-w-3xl text-muted">{about.summary}</p>
        </Reveal>
        <ul className={`grid gap-4 ${isComp ? "grid-cols-2" : "grid-cols-1"}`}>
            {about.strengths.map((strength, index) => (
                <li key={strength}>
                    <Reveal delay={index * 0.1} className="h-full">
                        <SpotlightCard>{strength}</SpotlightCard>
                    </Reveal>
                </li>
            ))}
        </ul>
        <Reveal className="mt-6 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
                <span className="text-muted">Looking for:</span>
                {about.lookingFor.roles.map((role) => (
                    <span key={role} className="rounded-full border border-line px-3 py-0.5 text-sm">{role}</span>
                ))}
            </div>
            <p className="text-muted"><EnvironmentOutlined className="mr-2" />Location: {about.lookingFor.location}</p>
            <p className="text-muted"><ClockCircleOutlined className="mr-2" />Availability: {about.lookingFor.availability}</p>
        </Reveal>
    </section>
);

export default About;
