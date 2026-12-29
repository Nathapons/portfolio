import React from "react";

const BackgroundGlow: React.FC = () => (
    <div aria-hidden="true">
        <div className="glow bg-accent -left-24 top-0" />
        <div className="glow bg-blue-500 -right-24 bottom-0" />
    </div>
);

export default BackgroundGlow;
