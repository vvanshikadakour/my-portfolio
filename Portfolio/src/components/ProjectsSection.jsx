import { ArrowRight, ExternalLink, Github } from "lucide-react";
import movie from "../assets/movie.png";
import ecom from "../assets/ecom.png";
import swiggy from "../assets/swiggy.png"

const projects = [
  {
    id: 1,
    title: "Movie Maniac",
    description:
      "Responsive movie app built with React.js and TMDB API, featuring Dark/Light Mode, genre filtering, and reusable components.",
    image: movie,
    tags: ["React", "TailwindCSS", "TMDB API"],
    demoUrl: "https://project-2-movies.onrender.com",
    githubUrl: "https://github.com/vvanshikadakour/Project-2-Movies",
  },
  {
    id: 2,
    title: "E-commerce Platform",
    description:
      "Full-stack MERN app with JWT authentication, OTP verification, real-time stock updates, secure checkout, and admin panel.",
    image: ecom,
    tags: ["React", "Node.js", "MongoDB"],
    demoUrl: "https://project-3-ecommencer-2.onrender.com",
    githubUrl: "https://github.com/vvanshikadakour/Project-3-Ecommencer-",
  },
  {
    id: 3,
    title: "Swiggy Clone",
    description:
      "Responsive food delivery app clone built with React.js, Vite, Redux, featuring restaurant listing, menu browsing, cart, and order simulation.",
    image: swiggy,
    tags: ["React.js", "Vite", "Redux", "CSS"],
    demoUrl: "https://project-1-swiggy.onrender.com",
    githubUrl: "https://github.com/vvanshikadakour/Project-1-swiggy",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project showcases my skills in frontend and backend development.
        </p>

        {/* ✅ Single-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover w-full"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/vvanshikadakour"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
