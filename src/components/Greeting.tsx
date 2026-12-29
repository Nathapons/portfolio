import React from "react";
import { GithubOutlined, LinkedinOutlined, MailOutlined, DownloadOutlined } from "@ant-design/icons";

import { Props, ContactInfo, ProfileContent } from "@/interfaces/globalInterfaces";
import Reveal from "@/components/Reveal";
import contactData from "@/data/Contact.json";
import profileData from "@/data/Profile.json";

const contact: ContactInfo = contactData;
const profile: ProfileContent = profileData;

const BUTTON = "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5";
const SECONDARY = `${BUTTON} border-line text-white hover:border-accent hover:text-white`;
const PRIMARY = `${BUTTON} border-accent bg-accent text-black hover:text-black`;

const Greeting: React.FC<Props> = ({ isComp }) => (
    <header
        className={`mx-auto flex max-w-content items-center px-6 text-white ${isComp ? "gap-14 py-20" : "flex-col-reverse gap-6 py-8 text-center"}`}
    >
        <Reveal className="flex-1">
            <p className="font-semibold text-accent">{profile.role} · {profile.location}</p>
            <h1 className={`my-3 font-bold leading-tight tracking-tight ${isComp ? "text-6xl" : "text-4xl"}`}>
                {profile.name}
            </h1>
            <p className="mb-7 text-muted">{profile.tagline}</p>
            <div className={`flex flex-wrap gap-2 ${isComp ? "" : "justify-center"}`}>
                <a className={PRIMARY} href={`${import.meta.env.BASE_URL}${contact.cvPath}`} download>
                    <DownloadOutlined />Download CV
                </a>
                <a className={SECONDARY} href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                    <GithubOutlined />GitHub
                </a>
                <a className={SECONDARY} href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <LinkedinOutlined />LinkedIn
                </a>
                <a className={SECONDARY} href={`mailto:${contact.email}`}>
                    <MailOutlined />Email
                </a>
            </div>
        </Reveal>
        <Reveal delay={0.2}>
            <img
                src={profile.photo}
                alt={profile.name}
                className={`morph bg-surface object-cover ${isComp ? "h-80 w-72" : "h-44 w-44"}`}
            />
        </Reveal>
    </header>
);

export default Greeting;
