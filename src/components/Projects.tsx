import React from "react";
import externalLink from "../assets/project/white-external-link.svg";
import github from "../assets/project/white-github.png";
import JSONPlaceholder from "../assets/project/json-placeholder.png";
import Ecommerce from "../assets/project/mern-ecommerce.png";
import ChatApp from "../assets/project/chat-app.png";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  gradient: string;
  github?: string;
  demo?: string;
}

const Projects: React.FC = () => {

  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce ",
      description:
        "Complete e-commerce solution from scratch using the MERN stack, featuring dual payment gateway integration (Stripe + Razorpay)",
      tags: ["React", "Tailwind", "MongoDB", "Express", "Node.js"],
      image: Ecommerce,
      gradient: "from-blue-500/20 to-cyan-500/20",
      github: "https://github.com/shivaram-dev/mern-ecommerce",
      demo: "https://mern-ecommerce-frontend-six-chi.vercel.app/",
    },
    {
      id: 2,
      title: "Chat Application",
      description:
        "Real-time chat application with WebSocket-based communication, featuring online status, image sharing",
      tags: ["React", "Tailwind", "MongoDB", "Express", "Node.js", "Socket.io"],
      image: ChatApp,
      gradient: "from-purple-500/20 to-pink-500/20",
      github: "https://github.com/shivaram-dev/chat-app",
      demo: "https://chat-app-rho-snowy.vercel.app/",
    },
    {
      id: 3,
      title: "JSON Placeholder Clone",
      description:
        "Full-stack JSON Placeholder API clone using Next.js 14 with App Router, implementing RESTful endpoints for posts, users, comments, and todos",
      tags: ["Next.js", "Tailwind", "Typescript"],
      image: JSONPlaceholder,
      gradient: "from-orange-500/20 to-red-500/20",
      github: "https://github.com/shivaram-dev/jsonplaceholder-clone",
      demo: "https://jsonplaceholder-clone-xi.vercel.app/",
    },
    

    // {
    //   id: 4,
    //   title: "Fitness Tracker App",
    //   description:
    //     "Mobile-first fitness application with workout planning, progress tracking, and social features to connect with other fitness enthusiasts.",
    //   tags: ["React Native", "Firebase", "Redux", "Charts"],
    //   image:
    //     "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    //   gradient: "from-green-500/20 to-emerald-500/20",
    //   github: "#",
    //   demo: "#",
    // },

    // {
    //   id: 5,
    //   title: "Music Streaming UI",
    //   description:
    //     "Beautiful music streaming interface with custom audio player, playlist management, and dynamic visualizations.",
    //   tags: ["React", "Audio API", "Framer Motion", "Tailwind"],
    //   image:
    //     "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80",
    //   gradient: "from-indigo-500/20 to-purple-500/20",
    //   github: "#",
    //   demo: "#",
    // },
    // {
    //   id: 6,
    //   title: "Task Management Tool",
    //   description:
    //     "Collaborative project management platform with kanban boards, team chat, and automated workflow integrations.",
    //   tags: ["Vue.js", "GraphQL", "MongoDB", "Socket.io"],
    //   image:
    //     "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    //   gradient: "from-teal-500/20 to-blue-500/20",
    //   github: "#",
    //   demo: "#",
    // },
  ];

  return (
    <section
      id="projects"
      className="bg-primary min-h-screen px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="font-family-primary mb-6  text-4xl font-bold text-secondary md:text-4xl">
            Projects
          </h2>
          {/* <p className="mx-auto max-w-2xl text-lg text-slate-400 md:text-xl">
            A collection of my recent work showcasing modern web development and
            creative problem-solving
          </p> */}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-slate-600 hover:shadow-2xl hover:shadow-purple-500/10">
                {/* Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <h3 className="mb-3 text-2xl font-bold transition-colors duration-300 group-hover:text-blue-400">
                    {project.title}
                  </h3>
                  <p className="mb-4 line-clamp-3 text-slate-400">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="rounded-full border border-slate-600/50 bg-slate-700/50 px-3 py-1 text-xs font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        className="flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors duration-300 hover:text-white"
                      >
                        <img
                          className="h-10 w-auto"
                          src={github}
                          alt="github"
                        />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors duration-300 hover:text-blue-400"
                      >
                        <img
                          className="h-10 w-auto"
                          src={externalLink}
                          alt="external link"
                        />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
