import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const technicalSkills = [
    { name: "HTML", level: 90 },
    { name: "Git & GitHub", level: 75 },
    { name: "CSS", level: 60 },
    { name: "Python", level: 50 },
    { name: "SQL", level: 40 },
    { name: "JavaScript", level: 30 },
  ];

  const softSkills = [
    "Communication",
    "Teamwork",
    "Problem-solving",
    "Adaptability",
    "Time Management",
    "Attention to Detail",
  ];

  const database = [
    "Mysql",
    "MongoDB",
    "NoSQL",
  ];

  const tools = [
    { name: "VS Code", icon: "💻" },
    { name: "Git", icon: "🔧" },
    { name: "GitHub", icon: "🐙" },
    { name: "Cisco Packet Tracer", icon: "🌐" },
    { name: "Figma", icon: "🎨" },
    {name:"chatGPT", icon:"🤖" },
  ];

  return (
    <section id="skills" ref={ref} className="py-16 sm:py-24 bg-gradient-hero relative overflow-hidden scroll-mt-24">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-5 hidden sm:block">
        <div className="absolute top-20 left-10 w-40 h-40 border border-primary rounded-full" />
        <div className="absolute bottom-20 right-10 w-60 h-60 border border-accent rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-20 h-20 border border-primary/50 rotate-45" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="section-title">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-5 sm:p-8 rounded-2xl shadow-card h-full">
              <h3 className="text-xl sm:text-2xl font-bold font-display mb-6 sm:mb-8">Technical Skills</h3>
              <div className="space-y-4 sm:space-y-6">
                {technicalSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex justify-between mb-1.5 sm:mb-2">
                      <span className="font-medium text-sm sm:text-base">{skill.name}</span>
                      <span className="text-primary font-semibold text-sm sm:text-base">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Soft Skills + Database */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-5 sm:p-8 rounded-2xl shadow-card h-full">

              {/* Soft Skills */}
              <h3 className="text-xl sm:text-2xl font-bold font-display mb-6">
                Soft Skills
              </h3>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {softSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium border border-primary/20 hover:border-primary/50 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              {/* Divider */}
              <div className="my-6 h-px w-full bg-white/10" />

              {/* Database */}
              <h4 className="text-lg sm:text-xl font-semibold font-display mb-4">
                Database
              </h4>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {database.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium border border-primary/20 hover:border-primary/50 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

            </div>
          </motion.div>
        </div> {/* end grid */}
        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 sm:mt-8"
        >
          <div className="glass-card p-5 sm:p-8 rounded-2xl shadow-card">
            <h3 className="text-xl sm:text-2xl font-bold font-display mb-6 sm:mb-8 text-center">Tools & Technologies</h3>
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="flex flex-col items-center gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-default"
                >
                  <span className="text-2xl sm:text-3xl">{tool.icon}</span>
                  <span className="text-xs sm:text-sm font-medium text-center">{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div> {/* end container */}
    </section>

  );
};

export default Skills;
