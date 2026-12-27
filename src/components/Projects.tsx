import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/lib/projects";

export default function Projects() {
    return (
        <section
            className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-6 py-16 text-center sm:py-20"
            aria-labelledby="projects-title"
        >
            <h1
                id="projects-title"
                className="font-heading text-5xl tracking-tight sm:text-6xl"
                style={{ color: "var(--accent)" }}
            >
                Projects
            </h1>
            {getProjects().map(project => (
                <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="group mt-6 grid w-full max-w-4xl items-center gap-6 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-left transition-colors hover:border-[var(--accent)] sm:grid-cols-2 sm:gap-10 sm:p-8"
                >
                    <div>
                        <div className="flex items-center gap-3">
                            {project.carouselLogo && (
                                <Image src={project.carouselLogo} alt="" width={48} height={48} />
                            )}
                            <h2 className="font-heading text-3xl">{project.title}</h2>
                        </div>
                        <p className="my-4 text-lg text-[var(--text-muted)]">{project.description}</p>
                        <span className="font-medium group-hover:underline">View project →</span>
                    </div>
                    {project.images?.[0] && (
                        <Image
                            src={project.images[0]}
                            alt={`${project.title} interface`}
                            width={800}
                            height={500}
                            sizes="(min-width: 640px) 400px, 90vw"
                            className="h-auto w-full rounded-xl"
                        />
                    )}
                </Link>
            ))}
        </section>
    );
}
