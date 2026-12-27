import type { Metadata } from "next";
import Projects from "@/components/Projects";
import { getSocialImage, getTwitterMetadata } from "@/lib/social-image";

export const metadata: Metadata = {
    title: "Projects",
    description: "Explore Recast, my offline file converter for Windows, macOS, and Linux.",
    alternates: {
        canonical: "/projects",
    },
    openGraph: {
        title: "Projects | Mustacho",
        description: "Explore Recast, my offline file converter for Windows, macOS, and Linux.",
        url: "https://mustacho.dev/projects",
        images: [getSocialImage("/projects", "Projects | Mustacho")],
    },
    twitter: getTwitterMetadata("/projects", "Projects | Mustacho", "Explore Recast, my offline file converter for Windows, macOS, and Linux."),
};

export default function ProjectsPage() {
    return (
        <main className="min-h-screen relative overflow-hidden" style={{ color: "var(--text-primary)" }}>
            <div className="pt-24 min-h-screen w-full flex flex-col justify-center">
                <Projects />
            </div>
        </main>
    );
}
