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
    <section id="about" ref={ref} className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Get to know more about my journey, education, and passion for technology
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-8 rounded-2xl shadow-card">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-primary">
                  <Code className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold font-display">Who am I?</h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                I am a dedicated BScIT student with a passion for technology and problem-solving. 
                Currently, I am improving my skills in various areas of IT, including web development, 
                database management, and software engineering.
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                I believe that a well-designed website should not only look visually appealing 
                but also provide a smooth and enjoyable interaction for visitors. My goal is to 
                create impactful digital experiences that make a difference.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Mumbai, Maharashtra</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  <span>B.Sc IT Student</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="glass-card p-4 rounded-xl text-center"
                >
                  <p className="text-3xl font-bold text-gradient">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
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
            <div className="glass-card p-8 rounded-2xl shadow-card">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-xl bg-gradient-accent">
                  <GraduationCap className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-2xl font-bold font-display">Education</h3>
              </div>

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.15 }}
                    className="relative pl-8 border-l-2 border-primary/30 hover:border-primary transition-colors duration-300"
                  >
                    <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-background border-2 border-primary" />
                    <h4 className="text-lg font-semibold">{edu.degree}</h4>
                    <p className="text-primary font-medium">{edu.institution}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </span>
                      <span className="px-2 py-0.5 bg-primary/10 rounded text-primary">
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
