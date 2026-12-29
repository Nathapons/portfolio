import React from "react";

import { CompanyLogo } from "@/interfaces/globalInterfaces";

const CompanyMark: React.FC<CompanyLogo> = ({ src, cropRatio, zoom }) => (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white sm:h-12 sm:w-12">
        <div
            className={cropRatio ? "w-4/5 overflow-hidden" : "h-full w-full p-1"}
            style={{ aspectRatio: cropRatio, transform: zoom ? `scale(${zoom})` : undefined }}
        >
            <img
                src={`${import.meta.env.BASE_URL}${src}`}
                alt=""
                className={`h-full w-full ${cropRatio ? "object-cover object-left" : "object-contain"}`}
            />
        </div>
    </div>
);

export default CompanyMark;
