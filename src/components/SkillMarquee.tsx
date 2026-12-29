import React from "react";
import Marquee from "react-fast-marquee";
import { useReducedMotion } from "framer-motion";

import languageSkillData from "@/data/MySkill.json";
import cloudSkillData from "@/data/CloudSkill.json";

const skills = [...cloudSkillData, ...languageSkillData];

const SkillMarquee: React.FC = () => {
    const reduceMotion = useReducedMotion();
    return (
        <div aria-hidden="true" className="border-y border-line py-3">
            <Marquee play={!reduceMotion} speed={40} autoFill>
                {skills.map((skill) => (
                    <span key={skill.alt} className="mx-4 flex items-center gap-2 text-xl font-bold text-muted">
                        <img src={skill.src} alt="" className="h-6 w-6" />{skill.alt}
                    </span>
                ))}
            </Marquee>
        </div>
    );
};

export default SkillMarquee;
