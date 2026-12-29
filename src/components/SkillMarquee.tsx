import React from "react";
import Marquee from "react-fast-marquee";
import { useReducedMotion } from "framer-motion";

import languageSkillData from "@/data/MySkill.json";
import cloudSkillData from "@/data/CloudSkill.json";

const skillNames = [...cloudSkillData, ...languageSkillData].map((skill) => skill.alt);

const SkillMarquee: React.FC = () => {
    const reduceMotion = useReducedMotion();
    return (
        <div aria-hidden="true" className="border-y border-line py-3">
            <Marquee play={!reduceMotion} speed={40} autoFill>
                {skillNames.map((name) => (
                    <span key={name} className="mx-4 text-xl font-bold text-muted">{name}</span>
                ))}
            </Marquee>
        </div>
    );
};

export default SkillMarquee;
