import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar, Code } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { label: "Projects Completed", value: "5+" },
    { label: "Technologies", value: "8+" },
    { label: "GPA", value: "8.9" },
    { label: "Internships", value: "1" },
  ];

  const education = [
    {
      degree: "B.Sc. IT",
      institution: "Mumbai University",
      period: "Jun 2023 - May 2026",
      gpa: "8.9 GPA",
    },
    {
      degree: "HSC",
      institution: "Saraf College",
      period: "Jun 2022 - May 2023",
      gpa: "69%",
    },
    {
      degree: "SSC",
      institution: "Our Lady of Remedy High School",
      period: "Jan 2018 - Dec 2019",
      gpa: "74%",
    },
  ];

  return (
    <section id="about" ref={ref} className="py-16 sm:py-24 relative overflow-hidden scroll-mt-24">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-48 sm:w-96 h-48 sm:h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-40 sm:w-80 h-40 sm:h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Get to know more about my journey, education, and passion for technology
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-5 sm:p-8 rounded-2xl shadow-card">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-primary">
                  <Code className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display">Who am I?</h3>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                I’m Khushi Choudhary, a passionate web developer and Information Technology undergraduate student at DSIMS, Mumbai, with a CGPA between 7.2 and 8.9. I have a strong interest in full-stack development, focusing on building responsive front-end interfaces and integrating RESTful APIs. I work with Python, C++, HTML, CSS, JavaScript, and SQL .
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                Currently, I’m a Web Developer Intern at Elevate Labs (Remote), where I gain hands-on experience building real-world web applications. I enjoy working in collaborative environments, continuously learning, and taking on new challenges. Outside of development, I love spending time with my family, traveling, singing, and drawing.
              </p>

              <div className="flex flex-wrap gap-3 sm:gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                  <span>Mumbai, Maharashtra</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                  <span>B.Sc IT Student</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="glass-card p-3 sm:p-4 rounded-xl text-center"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-5 sm:p-8 rounded-2xl shadow-card">
              <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-accent">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display">Education</h3>
              </div>

              <div className="space-y-6 sm:space-y-8">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.15 }}
                    className="relative pl-6 sm:pl-8 border-l-2 border-primary/30 hover:border-primary transition-colors duration-300"
                  >
                    <div className="absolute -left-2 sm:-left-2.5 top-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-background border-2 border-primary" />
                    <h4 className="text-base sm:text-lg font-semibold">{edu.degree}</h4>
                    <p className="text-primary font-medium text-sm sm:text-base">{edu.institution}</p>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-xs sm:text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        {edu.period}
                      </span>
                      <span className="px-2 py-0.5 bg-primary/10 rounded text-primary text-xs">
                        {edu.gpa}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
