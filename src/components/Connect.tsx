import React from "react";
import { LinkedinOutlined, MailOutlined } from "@ant-design/icons";

import { Props, ContactInfo, ProfileContent, AboutContent } from "@/interfaces/globalInterfaces";
import Reveal from "@/components/Reveal";
import contactData from "@/data/Contact.json";
import profileData from "@/data/Profile.json";
import aboutData from "@/data/About.json";

const contact: ContactInfo = contactData;
const profile: ProfileContent = profileData;
const about: AboutContent = aboutData;

const BUTTON = "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold";

const Connect: React.FC<Props> = ({ isComp }) => (
    <section className="border-t border-line px-6 py-14 text-center text-white">
        <Reveal>
            <h2 className={`mb-3 font-bold ${isComp ? "text-3xl" : "text-2xl"}`}>Connect</h2>
            <p className="mb-6 text-muted">{about.lookingFor.availability}</p>
            <div className="flex flex-wrap justify-center gap-2">
                <a className={`${BUTTON} border-accent bg-accent text-black hover:text-black`} href={`mailto:${contact.email}`}>
                    <MailOutlined />Email me
                </a>
                <a className={`${BUTTON} border-line hover:border-accent hover:text-white`} href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <LinkedinOutlined />LinkedIn
                </a>
            </div>
        </Reveal>
    </section>
);

export default Connect;
