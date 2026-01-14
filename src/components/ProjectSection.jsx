import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import React from "react";

const projects = [
  {
    id: 1,
    title: "Saas Landing Page",
    description: "A beatiful Landing page App using React and tailwind",
    image: "/projects/project1.png",
    tags: ["react", "tailwindcss", "supabase"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Orbit analytic Dashboard",
    description:
      "Interactive anlytics Dashboard with data visulization and filtering capabilities",
    image: "/projects/project2.png",
    tags: ["react", "tailwindcss", "D3.js"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "E-commerce Platform",
    description:
      "Full-featured e-commerce platform with user authentication and payment processing",
    image: "/projects/project3.png",
    tags: ["react", "Node.js", "tailwind"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

const ProjectSection = () => {
  return (
    <section id="Projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-2xl md:text-5xl font-bold mb-4 text-center">
          Featured
          <span className="text-primary">Projects</span>
        </h2>
        <p className=" text-muted-foreground mb-12 mx-2-2xl mx-auto text-center">
          Here are some of my recent projects Each projects was carefully
          crafted with attention detail,performance and user experience
        </p>

        <div className="grid grid-cols-1 mb:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg card-hover overflow-hidden shadow-xs"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-4 ">
                <div className=" flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tags) => (
                    <span className="rounded-full px-2 py-1 text-xm font-medium bg-primary/30 text-secondary-foreground border">
                      {tags}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-glow underline">
                {project.title}
              </h3>
              <p className="text-muted-foregorund text-sm  pb-3">
                {project.description}
              </p>
              <div className="flex justify-between items-center mb-2">
                <div className="flex space-x-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    className="text-foreground/20 hover:text-primary transiton-colors duration-300"
                  >
                    <ExternalLink  size={20}/> <p>Demo</p>
                  </a>
                  <a
                    href={project.githubUrl}
                      target="_blank"
                    className="text-foreground/20 hover:text-primary transiton-colors "
                  >
                    <Github  size={20}/> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-12 text-center text-foreground">
        <a href="#" 
        target="_blank" className="cosmic-button w-fit mx-auto gap-2 flex items-center justify-center">Check out my Github<ArrowRight/></a> 
      </div>

    </section>
  );
};

export default ProjectSection;
