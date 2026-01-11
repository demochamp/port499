import { motion } from "framer-motion";
import { ChevronDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import profileImage from "@/assets/khushi-profile.png";

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/demochamp", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/khushi-choudhary-957410201", label: "LinkedIn" },
    { icon: Mail, href: "mailto:choudharykhushi499@gmail.com", label: "Email" },
    { icon: SiWhatsapp, href: "https://wa.me/+917506075260", label: "WhatsApp" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero scroll-mt-24">
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="floating-circle w-32 h-32 bg-primary top-20 right-[20%]"
          animate={{ y: [-20, 20, -20], rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="floating-circle-alt w-20 h-20 bg-accent bottom-40 left-[10%]"
          animate={{ y: [20, -20, 20], x: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="floating-circle w-16 h-16 bg-primary/50 top-[40%] left-[5%]"
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="floating-circle-alt w-24 h-24 bg-accent/30 bottom-20 right-[5%]"
          animate={{ scale: [1, 1.2, 1], rotate: [0, -180, -360] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 pt-24 pb-16 md:py-20 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        {/* Content */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary font-medium mb-2 sm:mb-4 tracking-wider text-sm sm:text-base"
          >
            HELLO, I'M
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-7xl font-bold font-display mb-2 sm:mb-4"
          >
            Khushi <span className="text-gradient">Choudhary</span>
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-2xl md:text-3xl font-medium mb-4 sm:mb-6"
          >
            Aspiring <span className="text-primary">Full Stack Developer</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted-foreground text-sm sm:text-lg max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed"
          >
            B.Sc IT student passionate about building responsive interfaces
            and creating seamless digital experiences. Exploring the world
            of front-end and full-stack development.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-10 justify-center lg:justify-start"
          >
            <motion.a
              href="#contact"
              className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-primary text-primary-foreground font-semibold rounded-full flex items-center justify-center gap-2 shadow-glow transition-all duration-300 text-sm sm:text-base"
              whileHover={{ scale: 1.05, boxShadow: "0 0 50px hsl(174 72% 50% / 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </motion.a>
            
            <motion.a
              href="Khushi_Choudhary_Resume.pdf"
              download
              className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary text-primary font-semibold rounded-full flex items-center justify-center gap-2 hover:bg-primary/10 transition-all duration-300 text-sm sm:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-3 sm:gap-4 justify-center lg:justify-start"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 sm:p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                aria-label={link.label}
              >
                <link.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
        >
          <div className="relative">
            {/* Decorative ring - hidden on mobile for cleaner look */}
            <motion.div
              className="absolute -inset-3 sm:-inset-4 rounded-full border-2 border-primary/30 hidden sm:block"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -inset-6 sm:-inset-8 rounded-full border border-accent/20 hidden sm:block"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Image container */}
            <div className="relative w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-glow">
              <img
                src={profileImage}
                alt="Khushi Choudhary"
                className="w-full h-full object-cover object-top"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator - hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span className="text-xs sm:text-sm">Scroll Down</span>
          <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
