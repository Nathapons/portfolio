import React from "react";
import { Link } from "react-router-dom";

import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import { CertificateItem, Props } from "@/interfaces/globalInterfaces";
import { ROUTES } from "@/routes";
import certificateData from "@/data/Certificate.json";

const LATEST_COUNT = 3;
const latest = (certificateData as Omit<CertificateItem, "id">[]).slice(0, LATEST_COUNT);

const LatestCertificates: React.FC<Props> = ({ isComp }) => (
    <section className="mx-auto max-w-content px-6 py-12 text-white">
        <Reveal className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-3xl font-bold">Latest certificates</h2>
            <Link to={ROUTES.certificates} className="text-accent">View all →</Link>
        </Reveal>
        <div className={`grid gap-4 ${isComp ? "grid-cols-3" : "grid-cols-1"}`}>
            {latest.map((certificate, index) => (
                <Reveal key={certificate.title} delay={index * 0.1}>
                    <a href={certificate.credentialUrl} target="_blank" rel="noopener noreferrer" className="block h-full hover:text-white">
                        <SpotlightCard>
                            <img src={certificate.imageUrl} alt="" loading="lazy" className="mb-4 aspect-[4/3] w-full rounded-xl object-contain" />
                            <h3 className="mb-2 font-semibold">{certificate.title}</h3>
                            <p className="text-sm text-muted">{certificate.issuer} · {certificate.date}</p>
                        </SpotlightCard>
                    </a>
                </Reveal>
            ))}
        </div>
    </section>
);

export default LatestCertificates;
