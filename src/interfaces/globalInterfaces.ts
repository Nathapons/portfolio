import React from "react";

export interface Props {
    isComp: boolean
}

export interface MenuItemProps {
    name: string;
    path: string;
    icon: React.ReactNode;
}

export interface MenuBarProps {
    menuItems: MenuItemProps[];
}

export interface TechStackItem {
    src: string;
    alt: string;
}

export interface CompanyLogo {
    src: string;
    /** Width / height of the left-hand symbol to keep from a wide wordmark. */
    cropRatio?: number;
    zoom?: number;
}

export interface ExperienceItem {
    id: Number;
    position: string;
    company: string;
    logo: CompanyLogo;
    location: string;
    duration: string;
    project: string;
    achievements: string[];
    technologies: string[];
}

export interface CertificateItem {
    id: number;
    title: string;
    issuer: string;
    date: string;
    imageUrl: string;
    credentialUrl: string;
}

export interface MetricSnapshot {
    date: string;
    totalVulnerabilities: number;
    highRisk: number;
    mediumRisk: number;
    lowRisk: number;
    veryLowRisk: number;
    effort: number;
    effortUnit: string;
    fixedCount?: number;
    successRate?: number;
}

export interface TimelinePhase {
    phase: string;
    duration: string;
    effort: string;
    description: string;
    status: "completed" | "in-progress" | "planned";
}

export interface Challenge {
    title: string;
    description: string;
}

export interface SolutionGroup {
    category: string;
    items: string[];
}

export interface Achievement {
    icon: string;
    label: string;
    value: string;
}

// แถวหนึ่งของตารางเทียบเกณฑ์ (เช่น "Price", "Scope of Work") กับค่าของ
// แต่ละคอลัมน์ใน ComparisonTable.columns ตามลำดับ index เดียวกัน
export interface ComparisonRow {
    criterion: string;
    values: string[];
}

// ตารางเทียบตัวเลือก (เช่น vendor 3 เจ้า) แบบ criterion-first — ใช้ตอน
// challenges/solutions ธรรมดาไม่พอจะเล่าเรื่อง "เทียบตัวเลือกหลายตัว"
// winnerColumnIndex ใช้ไฮไลต์คอลัมน์ที่ถูกเลือกในตอนจบ
export interface ComparisonTable {
    columns: string[];
    winnerColumnIndex: number;
    rows: ComparisonRow[];
}

export type ProjectTheme = "security" | "resilience";

export type ProjectLinkKind = "github" | "demo";

export interface ProjectLink {
    kind: ProjectLinkKind;
    label: string;
    url: string;
}

export interface ProjectItem {
    id: string;
    title: string;
    subtitle: string;
    company: string;
    role: string;
    status: string;
    startDate: string;
    endDate: string;
    tags: string[];
    theme: ProjectTheme;
    image?: string;
    links?: ProjectLink[];
    metrics?: { before: MetricSnapshot; after: MetricSnapshot };
    timeline?: TimelinePhase[];
    challenges?: Challenge[];
    solutions?: SolutionGroup[];
    comparisonTable?: ComparisonTable;
    achievements?: Achievement[];
    techStack?: Record<string, string[]>;
    skills?: string[];
}

export type SkillLevel = "Expert" | "Advanced" | "Intermediate" | "Beginner";

export interface SkillItem {
    name: string;
    level: SkillLevel;
    note: string;
}

export interface SkillCategory {
    category: string;
    skills: SkillItem[];
}

export interface AboutContent {
    headline: string;
    summary: string;
    strengths: string[];
    lookingFor: {
        roles: string[];
        location: string;
        availability: string;
    };
}

export interface ContactInfo {
    email: string;
    cvPath: string;
}

export interface ProfileContent {
    name: string;
    role: string;
    location: string;
    tagline: string;
    photo: string;
    githubUrl: string;
    linkedinUrl: string;
}
