import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 sm:py-8 border-t border-border bg-card/50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted-foreground text-xs sm:text-sm flex items-center gap-1 order-3 md:order-2"
          >
            © {currentYear} Made with <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary fill-primary" /> by Khushi Choudhary.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
