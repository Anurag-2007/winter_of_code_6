"use client";

import JumbleText from "@/components/jumble";
import Image from "next/image";
import Link from "next/link";

import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { IoChatbox, IoBookOutline, IoLogoLinkedin } from "react-icons/io5";
import { HiOutlineLightBulb } from "react-icons/hi";
import { MdCenterFocusStrong, MdEmail } from "react-icons/md";

import asset1 from "../public/org.svg";
import projectbanner from "../public/projectbanner.svg";

import type { Org } from "@/data/orgs";

// --------------------------------------
// Reusable components
// --------------------------------------

const Badge = ({ text }: { text: string }) => (
    <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/80">
        {text}
    </span>
);

const MentorCard = ({ mentor }: { mentor: Org["mentors"][number] }) => (
    <div className="relative flex min-h-28 md:min-h-20 items-center justify-between rounded-2xl bg-brand/10 px-4 py-3">
        <div>
            <p className="absolute left-4 top-0 max-w-[calc(100%-2rem)] break-words rounded-b-xl bg-black px-4 py-2 font-chakra text-base md:left-8 md:text-xl font-semibold text-white">
                {mentor.name || "Mentor"}
            </p>
        </div>

        <div className="absolute bottom-0 right-0 flex gap-2 rounded-tl-xl bg-black px-4 py-2">
            {mentor.email && (
                <Link
                    href={`mailto:${mentor.email}`}
                    className="rounded-3xl bg-white/5 p-2 text-lg font-semibold text-brand hover:text-brand/80"
                    aria-label={`Email ${mentor.name || "mentor"}`}
                >
                    <MdEmail />
                </Link>
            )}

            {mentor.linkedin && (
                <Link
                    href={mentor.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-3xl bg-white/5 p-2 text-lg font-semibold text-brand hover:text-brand/80"
                    aria-label={`${mentor.name || "Mentor"} LinkedIn`}
                >
                    <IoLogoLinkedin />
                </Link>
            )}
        </div>
    </div>
);

// --------------------------------------
// Project card
// --------------------------------------

const ProjectCard = ({
    project,
}: {
    project: Org["projects"][number];
}) => (
    <div className="group relative h-fit overflow-hidden rounded-3xl bg-gradient-to-r from-brand/10 to-white/5 break-words px-5 md:px-16 pb-10 pt-4 font-chakra shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] backdrop-blur-sm">
        <div>
            <p className="relative -mt-4 w-fit max-w-full rounded-b-xl bg-black px-4 py-2 text-xl md:absolute md:left-14 md:top-0 md:mt-0 md:text-2xl font-semibold text-white">
                {project.title}
            </p>

            <p className="mt-4 text-base text-white/75 md:mt-14">
                {project.description}
            </p>
        </div>

        {project.tech?.length > 0 && (
            <div className="mb-8 mt-4 flex flex-wrap gap-2">
                {project.tech.map((stack, index) => (
                    <span
                        key={`${stack}-${index}`}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85 ring-1 ring-white/15"
                    >
                        {stack}
                    </span>
                ))}
            </div>
        )}

        <div className="mt-4 space-y-4">
            {project.problemStatement && (
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-brand">
                        <HiOutlineLightBulb className="h-4 w-4" />
                        <p className="text-base uppercase tracking-[0.14em]">
                            Problem Statement
                        </p>
                    </div>

                    <p className="whitespace-pre-line text-base leading-relaxed text-white/85">
                        {project.problemStatement}
                    </p>
                </div>
            )}

            {project.focusArea && (
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-brand">
                        <MdCenterFocusStrong className="h-4 w-4" />
                        <p className="text-base uppercase tracking-[0.14em]">
                            Focus Area
                        </p>
                    </div>

                    <p className="whitespace-pre-line text-base leading-relaxed text-white/85">
                        {project.focusArea}
                    </p>
                </div>
            )}

            {project.contributionGuide && (
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-brand">
                        <IoBookOutline className="h-4 w-4" />
                        <p className="text-base uppercase tracking-[0.14em]">
                            Student Contribution Guide
                        </p>
                    </div>

                    <p className="whitespace-pre-line text-base leading-relaxed text-white/85">
                        {project.contributionGuide}
                    </p>
                </div>
            )}
        </div>

        {project.githubLink && (
            <div className="mt-10 flex flex-wrap items-center justify-end gap-3">
                <Link
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center rounded-full border border-white/20 bg-white/5 p-3 text-3xl font-semibold text-white transition hover:border-brand/70 hover:text-brand"
                    aria-label="View project on GitHub"
                >
                    <FaGithub />
                </Link>
            </div>
        )}
    </div>
);

// --------------------------------------
// Reusable external icon link
// --------------------------------------

const IconLink = ({
    href,
    children,
    label,
    primary = false,
}: {
    href?: string;
    children: React.ReactNode;
    label: string;
    primary?: boolean;
}) => {
    const isActive = Boolean(href?.trim());

    const base =
        "relative group rounded-full p-3 text-lg flex justify-center items-center transition";

    const activePrimary =
        "bg-brand text-black hover:brightness-110 shadow-[0_14px_38px_-30px_rgba(0,0,0,0.9)] cursor-pointer";

    const activeSecondary =
        "border border-white/20 bg-white/5 text-white hover:border-brand/70 hover:text-brand cursor-pointer";

    const disabled =
        "border border-white/10 bg-white/5 text-white/40 cursor-not-allowed opacity-60";

    if (!isActive) {
        return (
            <div className={`${base} ${disabled}`}>
                {children}

                <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-white opacity-0 group-hover:opacity-100">
                    {label} not available
                </span>
            </div>
        );
    }

    return (
        <Link
            href={href!}
            target="_blank"
            rel="noopener noreferrer"
            className={`${base} ${primary ? activePrimary : activeSecondary}`}
        >
            {children}

            <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-white opacity-0 group-hover:opacity-100">
                Open {label}
            </span>
        </Link>
    );
};

// --------------------------------------
// Organisation showcase
// --------------------------------------

const OrgShowcase = ({ org }: { org: Org }) => {
    return (
        <section className="relative isolate w-full overflow-x-hidden bg-gradient-to-b from-black via-black to-black pb-20 pt-4">

            {/* Background decorations */}

            <div className="-z-10 absolute right-[-25%] top-[88vh] w-[25%] translate-x-[-50%] translate-y-[-40.5%]">
                <Image
                    className="mx-auto w-full"
                    src={projectbanner}
                    alt="Project decoration"
                />
            </div>

            <div className="-z-10 absolute left-[0%] top-[150vh] w-[25%] translate-x-[-50%] translate-y-[-40.5%]">
                <Image
                    className="mx-auto w-full"
                    src={projectbanner}
                    alt="Project decoration"
                />
            </div>

            <div className="relative mx-auto flex w-full flex-col gap-10 px-3 md:px-8">

                {/* Organisation header */}

                <header className="grid min-h-[80vh] gap-8 rounded-[32px] bg-white/5 px-5 pb-8 pt-20 md:px-24 md:py-10 backdrop-blur">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

                        {/* Organisation information */}

                        <div className="min-w-0 space-y-4">
                            <p className="absolute top-0 w-fit rounded-b-xl bg-black px-4 py-4 font-kleemax text-base uppercase tracking-[0.18em] text-brand">
                                Organisation Profile
                            </p>

                            <h1 className="break-words font-kleemax text-2xl font-bold leading-tight text-white sm:text-5xl">
                                <JumbleText
                                    text={org.name.toUpperCase()}
                                    id="registerhere"
                                />
                            </h1>

                            {org.tagline && (
                                <p className="font-chakra text-lg font-semibold text-white/80">
                                    {org.tagline}
                                </p>
                            )}

                            <p className="whitespace-pre-line break-words font-chakra text-base text-white/70">
                                {org.description}
                            </p>

                            {/* Focus areas */}

                            {org.focusAreas?.length > 0 && (
                                <div className="flex flex-wrap gap-2 font-chakra">
                                    {org.focusAreas.map((area, index) => (
                                        <Badge
                                            key={`${area}-${index}`}
                                            text={area}
                                        />
                                    ))}
                                </div>
                            )}

                            {/* Organisation links */}

                            <div className="flex flex-wrap gap-3 font-chakra">
                                <IconLink
                                    href={org.website}
                                    label="Website"
                                    primary
                                >
                                    <FaExternalLinkAlt />
                                </IconLink>

                                <IconLink
                                    href={org.chat}
                                    label="Chat"
                                >
                                    <IoChatbox />
                                </IconLink>

                                <IconLink
                                    href={org.repo}
                                    label="GitHub"
                                >
                                    <FaGithub />
                                </IconLink>
                            </div>
                        </div>

                        {/* Organisation image */}

                        <div className="relative flex h-full w-full items-center justify-center">
                            <div className="absolute inset-4 rounded-[28px] bg-gradient-to-br from-white/10 via-white/5 to-transparent blur-2xl" />

                            <div className="relative overflow-hidden p-4 shadow-[0_18px_60px_-35px_rgba(0,0,0,0.7)]">
                                <Image
                                    className="relative h-full w-[250px] object-contain backdrop-blur"
                                    src={asset1}
                                    alt=""
                                />

                                <div className="absolute bottom-0 left-0 flex h-full w-full items-center justify-center">
                                    <Image
                                        src={org.heroImage}
                                        alt={org.name}
                                        width={920}
                                        height={620}
                                        className="h-auto w-[80%]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Mentors and projects */}

                <div className="md:px-8">
                    <div className="space-y-6">

                        {/* Mentors section */}

                        <div className="space-y-3 pt-16">
                            <div className="mb-6 flex items-center justify-center font-kleemax text-2xl">
                                <h2 className="text-brand">MENTORS</h2>
                            </div>

                            {org.mentors?.length > 0 ? (
                                <div className="grid gap-3 md:grid-cols-3">
                                    {org.mentors.map((mentor, index) => (
                                        <MentorCard
                                            key={`${mentor.name || "mentor"}-${index}`}
                                            mentor={mentor}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center font-chakra text-white/50">
                                    Mentor details will be updated soon.
                                </p>
                            )}
                        </div>

                        {/* Projects section */}

                        <div className="space-y-3 pb-8 pt-16">
                            <div className="mb-6 flex items-center justify-center font-kleemax text-2xl">
                                <h2 className="text-brand">PROJECTS</h2>
                            </div>

                            {org.projects?.length > 0 ? (
                                <div className="grid gap-10 lg:grid-cols-1">
                                    {org.projects.map((project, index) => (
                                        <ProjectCard
                                            key={`${project.title}-${index}`}
                                            project={project}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center font-chakra text-white/50">
                                    Projects will be updated soon.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Collaboration section */}

                <div className="relative rounded-3xl md:mx-8 bg-gradient-to-r from-brand/20 via-white/5 to-brand/10 px-6 py-8 text-white md:px-24 md:py-10 shadow-[0_22px_70px_-50px_rgba(0,0,0,0.7)]">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-2">
                            <h2 className="font-chakra text-2xl font-semibold md:text-4xl">
                                Ready to collaborate?
                            </h2>

                            <p className="max-w-2xl font-chakra text-base text-white/70">
                                Join the community chat, review the issue
                                tracker, and pick a project to start
                                contributing. Mentors are available to help
                                you scope your first patch.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 rounded-xl md:absolute md:bottom-0 md:right-5 md:rounded-b-none bg-black px-4 py-2">
                            <IconLink
                                href={org.chat}
                                label="Chat"
                            >
                                <IoChatbox />
                            </IconLink>

                            <IconLink
                                href={org.repo}
                                label="GitHub"
                            >
                                <FaGithub />
                            </IconLink>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default OrgShowcase;