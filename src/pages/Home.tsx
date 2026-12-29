import React, { useEffect, useState } from "react";
import Greeting from "../components/Greeting";
import About from "../components/About";
import SkillsPanel from "../components/SkillsPanel";
import WorkExperience from "../components/WorkExperience";
import SkillMarquee from "../components/SkillMarquee";
import FeaturedProjects from "../components/FeaturedProjects";
import Connect from "../components/Connect";
import LatestCertificates from "../components/LatestCertificates";

const Home: React.FC = () => {
  const [isComp, setIsComp] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsComp(window.innerWidth > 1050);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <main>
      <div id="greeting">
        <Greeting isComp={isComp} />
      </div>
      <SkillMarquee />
      <div id="about">
        <About isComp={isComp} />
      </div>
      <div id="projects">
        <FeaturedProjects isComp={isComp} />
      </div>
      <div id="work_experience">
        <WorkExperience isComp={isComp} />
      </div>
      <div id="certificates">
        <LatestCertificates isComp={isComp} />
      </div>
      <div id="skills">
        <SkillsPanel isComp={isComp} />
      </div>
      <Connect isComp={isComp} />
    </main>
  );
};

export default Home;
