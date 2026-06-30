import { ArrowRight, ExternalLink, GithubIcon } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Moive Investment Platform",
        description: "Invest in carefully selected movie projects and become part of the filmmaking journey from production to release.Our platform connects investors and filmmakers with transparency, security, and growth opportunities.",
        image: "./projects/movieInvestment.png",
        tags: ["Spring Boot", "Spring Security", "React.Js"],
        deploy: "https://careerguidanceproject.vercel.app/",
        github: "https://github.com/Srinivas-F6/movieInvestment.git"
    },
    {
        id: 2,
        title: "Career Guaidance",
        description: "Career Guidance Website helps students and professionals discover the right career path based on their skills, interests, and goals.",
        image: "./projects/careerguaidance.png",
        tags: ["React", "Spring boot", "Material UI"],
        deploy: "https://careerguidanceproject.vercel.app/",
        github: "https://github.com/Srinivas-F6/careerguaidance_project.git"
    },
    {
        id: 2,
        title: "Tasty Menu",
        description: "Food Menu Website lets users easily explore a variety of delicious dishes, choose their favorites, and enjoy a smooth food selection experience.",
        image: "./projects/menu.png",
        tags: ["HTML", "CSS", "JavaScript"],
        deploy: "https://foodmenucardproject.vercel.app/",
        github: "https://github.com/Srinivas-F6/Food_MenuCard.git",
    },
];


export function Projects() {
    return (
        <section id="projects" className="py-15 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Featured{" "}
                    <span className="text-primary"> Projects</span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are the some projects, which I have completed recently through applying
                    the concepts which I had learned
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {
                        projects.map((project) => (
                            <div className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col h-full">
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>

                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex flex-wrap gap-1 mb-1">
                                        {project.tags.map((tag, k) => (
                                            <span
                                                key={k}
                                                className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="text-xl font-semibold mb-1 text-primary">
                                        {project.title}
                                    </h3>

                                    <p className="text-muted-foreground text-sm">
                                        {project.description}
                                    </p>

                                    {/* Footer */}
                                    <div className="mt-auto pt-4 flex justify-start">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <GithubIcon size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className="text-center mt-12">
                    <a className="cosmic-button w-fit flex items-center mx-auto gap-2"
                        href="https://github.com/Srinivas-F6"
                        target="_blank"
                    >
                        Check My Github <ArrowRight size={15} />
                    </a>
                </div>

            </div>

        </section>
    )
}