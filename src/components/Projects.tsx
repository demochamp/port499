import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Portfolio Website",
      description: "Built a personal portfolio site using HTML, CSS, and JavaScript with a responsive design for mobile and desktop.",
      technologies: ["HTML", "CSS", "JavaScript"],
      date: "Nov 2023",
      github: "https://github.com/demochamp",
      live: "https://chy-khushi-portfolio.netlify.app/",
    },
    {
      title: "JD Sale Company Website",
      description: "Built a Industrial Water Treatment Chemical company site using HTML, CSS, and JavaScript with a responsive design for mobile and desktop.",
      technologies: ["HTML", "CSS", "JavaScript", "EmailJS"],
      date: "Dec 2025",
      github: "https://github.com/demochamp",
      live: "https://jdantiscalant.com/",
    },
    {
      title: "AI Resume Builder",
      description: "Created an AI-powered resume builder tool using HTML, CSS, JavaScript, and Node.js for automated resume generation.",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "AI"],
      date: "Jul 2025",
      github: "https://github.com/demochamp",
      live: "https://demochamp.github.io/AI_Resume_Builder/",
    },
    {
      title: "Recipe App",
      description: "Developed a recipe generator app using REST APIs, delivering dynamic content with HTML, CSS, and JavaScript.",
      technologies: ["HTML", "CSS", "JavaScript", "REST API"],
      date: "Jun 2025",
      github: "https://github.com/demochamp",
      live: "https://demochamp.github.io/Recipe-App/",
    },
    {
      title: "Farm Game",
      description: "Designed a farming simulation game with interactive features using HTML, CSS, and JavaScript.",
      technologies: ["HTML", "CSS", "JavaScript", "Game Dev"],
      date: "May 2025",
      github: "https://github.com/demochamp",
      live: "https://demochamp.github.io/Virtual_farm_game/",
    },
    {
      title: "Amazon Website Clone",
      description: "Built a clone of the Amazon e-commerce site with product listings using HTML, CSS, and JavaScript.",
      technologies: ["HTML", "CSS", "JavaScript", "E-commerce"],
      date: "2025",
      github: "https://github.com/demochamp",
      live: "https://demochamp.github.io/amazon_clone/",
    },
  ];

  return (
    <section id="projects" ref={ref} className="py-16 sm:py-24 bg-gradient-hero relative overflow-hidden scroll-mt-24">
      {/* Background patterns - hidden on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 border border-primary/10 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-48 h-48 border border-accent/10 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="section-title">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Some of the projects I've worked on to enhance my skills
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass-card p-4 sm:p-6 rounded-2xl shadow-card h-full flex flex-col hover:shadow-glow transition-all duration-300 border border-transparent hover:border-primary/30">
                {/* Header */}
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <motion.div
                    className="p-2.5 sm:p-3 rounded-xl bg-primary/10 text-primary"
                    whileHover={{ rotate: -10 }}
                  >
                    <Folder className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.div>
                  <div className="flex gap-2 sm:gap-3">
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        whileHover={{ y: -2 }}
                        aria-label="View on GitHub"
                      >
                        <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.a>
                    )}
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        whileHover={{ y: -2 }}
                        aria-label="View live site"
                      >
                        <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm flex-1 mb-3 sm:mb-4">
                  {project.description}
                </p>

                {/* Footer */}
                <div className="mt-auto">
                  <p className="text-xs text-muted-foreground mb-2 sm:mb-3">{project.date}</p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs bg-secondary text-secondary-foreground rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-8 sm:mt-12"
        >
          <motion.a
            href="https://github.com/demochamp"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/10 transition-all duration-300 text-sm sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-4 h-4 sm:w-5 sm:h-5" />
            View More on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
