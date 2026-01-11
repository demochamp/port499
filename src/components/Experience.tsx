import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Web Development Intern",
      company: "Elevate Labs",
      location: "Remote",
      period: "Jan 2025 - Present",
      duration: "3 months (Ongoing)",
      type: "current",
      description: [
        "Working on building responsive and interactive web applications using modern technologies",
        "Collaborating with the development team to implement new features and improvements",
        "Learning industry best practices for front-end development and version control",
        "Contributing to real-world projects and gaining hands-on experience in web development",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React", "Git"],
    },
    {
      title: "Web Development Intern",
      company: "Elevate Labs",
      location: "Remote",
      period: "Dec 2024 - Dec 2024",
      duration: "1 month (Completed)",
      type: "completed",
      description: [
        "Successfully completed a one-month intensive web development internship",
        "Built responsive web pages and gained practical experience in HTML, CSS, and JavaScript",
        "Learned to work with Git for version control and collaborative development",
        "Received certificate of completion for demonstrating skills in web development fundamentals",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Git"],
    },
    {
      title: "Company Website",
      company: "JD Sales",
      location: "Remote",
      period: "Dec 2025",
      type: "completed",
      description: [
        "Built a responsive website for an Industrial Water Treatment Chemicals company using HTML, CSS, Bootstrap, Tailwind CSS, and JavaScript.", "The site is fully optimized for both mobile and desktop devices and is live, hosted on Hostinger.", "Implemented interactive JavaScript features to enhance usability and overall user experience.",
      ],
      technologies: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "JavaScript", "Git", "Github Pages", "Hostinger" ],
    },
  ];

  return (
    <section id="experience" ref={ref} className="py-16 sm:py-24 relative overflow-hidden scroll-mt-24">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="section-title">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="section-subtitle mx-auto">
            My professional journey and internship experiences
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.title}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              className="relative"
            >
              {/* Timeline connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-5 sm:left-6 top-14 sm:top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/20" />
              )}

              <div className="flex gap-4 sm:gap-6 mb-6 sm:mb-8">
                {/* Timeline dot */}
                <motion.div
                  className={`relative z-10 flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${exp.type === "current"
                    ? "bg-gradient-primary animate-pulse-glow"
                    : "bg-gradient-accent"
                    }`}
                  whileHover={{ scale: 1.1 }}
                >
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </motion.div>

                {/* Content */}
                <div className="flex-1 glass-card p-4 sm:p-6 md:p-8 rounded-2xl shadow-card hover:shadow-glow transition-shadow duration-300">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-start justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
                    <div>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-display">{exp.title}</h3>
                      <p className="text-primary font-semibold text-base sm:text-lg">{exp.company}</p>
                    </div>
                    {exp.type === "current" && (
                      <span className="px-2.5 sm:px-3 py-1 bg-primary/20 text-primary rounded-full text-xs sm:text-sm font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full animate-pulse" />
                        Currently Working
                      </span>
                    )}
                    {exp.type === "completed" && (
                      <span className="px-2.5 sm:px-3 py-1 bg-accent/20 text-accent rounded-full text-xs sm:text-sm font-medium">
                        Completed ✓
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      {exp.location}
                    </span>
                    <span className="text-primary font-medium">{exp.duration}</span>
                  </div>

                  <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                    {exp.description.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                        className="flex items-start gap-2 text-muted-foreground text-xs sm:text-sm md:text-base"
                      >
                        <span className="text-primary mt-1">▹</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 sm:px-3 py-0.5 sm:py-1 bg-secondary text-secondary-foreground rounded-md text-xs sm:text-sm"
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
      </div>
    </section>
  );
};

export default Experience;
