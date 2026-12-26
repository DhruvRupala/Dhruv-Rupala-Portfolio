
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Instagram,
  ChevronDown,
  Maximize2,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import profileImage from '@/assets/Degree Photo.jpg';

const roles = [
  'Software Engineer',
  'Full-Stack Developer',
  'Security-Focused Developer',
  'Security Analyst Trainee',
];

const socialLinks = [
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/dhruvrupala/',
    label: 'LinkedIn',
  },
  {
    icon: Github,
    href: 'https://github.com/DhruvRupala',
    label: 'GitHub',
  },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/dhruv._rupala/',
    label: 'Instagram',
  },
  {
    icon: Mail,
    href: 'mailto:dhruvrupala013@gmail.com',
    label: 'Email',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
};

export const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isImageOpen, setIsImageOpen] = useState(false);

  const imageButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Typewriter effect
  useEffect(() => {
    const role = roles[currentRole];
    const typeSpeed = isDeleting ? 30 : 60;
    const pauseTime = 2000;

    if (!isDeleting && displayText === role) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);

      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? role.substring(0, displayText.length - 1)
          : role.substring(0, displayText.length + 1)
      );
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  // Fullscreen image controls
  useEffect(() => {
    if (!isImageOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsImageOpen(false);
      }

      if (event.key === 'Tab') {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      imageButtonRef.current?.focus();
    };
  }, [isImageOpen]);

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-20 pb-24 px-4 sm:px-6 overflow-hidden"
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Text Content */}
            <motion.div
              className="space-y-6 order-2 lg:order-1 text-center lg:text-left"
              variants={container}
              initial="hidden"
              animate="show"
            >
              <motion.div
                variants={fadeUp}
                className="space-y-3"
              >
                <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                  👋 Welcome to my portfolio
                </span>

                <h1 className="text-[2.5rem] leading-tight sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight break-words hyphens-auto">
                  Hi, I'm{' '}
                  <span className="text-gradient inline-block w-full sm:w-auto">
                    Dhruv Rupala
                  </span>
                </h1>
              </motion.div>

              {/* Animated Roles */}
              <motion.div
                variants={fadeUp}
                className="min-h-[3rem] sm:min-h-[3rem]"
              >
                <span className="text-xl sm:text-2xl md:text-3xl text-muted-foreground font-medium">
                  {displayText}

                  <span className="inline-block w-0.5 h-6 sm:h-7 bg-primary ml-1 animate-pulse align-middle" />
                </span>
              </motion.div>

              {/* Introduction */}
              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mx-auto lg:mx-0"
              >
                I’m a B.Tech Computer Science graduate interested
                in building useful web applications and AI-powered
                solutions. I enjoy working with full-stack
                technologies, exploring new tools, and learning
                about cybersecurity. I’m always looking for
                opportunities to apply what I know, work on
                real-world problems, and keep improving as a
                developer.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 justify-center lg:justify-start"
              >
                <Button
                  asChild
                  className="gradient-primary text-primary-foreground shadow-glow hover:shadow-glow-strong transition-all duration-300 h-12 px-8 text-base font-semibold rounded-xl"
                >
                  <a href="#contact">
                    Let's Connect
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button
                  variant="outline"
                  asChild
                  className="h-12 px-8 text-base rounded-xl border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
                >
                  <a
                    href="https://drive.google.com/file/d/1DbqH3i8qPcrjP_N8OGk9JijssTic0pSh/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </a>
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div
                variants={fadeUp}
                className="flex gap-3 pt-4 justify-center lg:justify-start"
              >
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.href.startsWith('mailto:')
                        ? undefined
                        : '_blank'
                    }
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group relative p-3 rounded-xl bg-secondary/50 border border-border/30 hover:border-primary/40 hover:bg-primary/10 transition-all duration-300"
                  >
                    <social.icon className="h-5 w-5 text-foreground/70 group-hover:text-primary transition-colors duration-300" />

                    <span className="absolute -inset-0.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/5 blur-sm -z-10" />
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* Profile Image */}
            <motion.div
              className="flex justify-center order-1 lg:order-2"
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.8,
                ease: 'easeOut',
                delay: 0.2,
              }}
            >
              <div className="relative">

                {/* Animated Gradient Glow */}
                <div className="absolute inset-0 gradient-accent rounded-full blur-3xl opacity-20 animate-glow-pulse scale-110 pointer-events-none" />

                {/* Clickable Profile Photo */}
                <motion.button
                  ref={imageButtonRef}
                  type="button"
                  onClick={() => setIsImageOpen(true)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label="View full profile photograph"
                  aria-haspopup="dialog"
                  title="Click to view full photo"
                  className="group relative block w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-[22rem] xl:h-[22rem] rounded-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >

                  {/* Rotating Gradient Ring */}
                  <div className="absolute inset-0 rounded-full animate-gradient-rotate">
                    <div className="w-full h-full rounded-full gradient-primary p-[3px]">
                      <div className="w-full h-full rounded-full bg-background" />
                    </div>
                  </div>

                  {/* Profile Photo - Cropping Fixed */}
                  <div className="absolute inset-[6px] rounded-full overflow-hidden bg-white">
                    <img
                      src={profileImage}
                      alt="Dhruv Rupala — Full-Stack Developer"
                      className="w-full h-full object-cover object-top scale-[0.90] translate-y-[4%]"
                      draggable={false}
                      fetchPriority="high"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                      <Maximize2 className="h-8 w-8 text-white" />

                      <span className="text-white text-sm font-medium">
                        View Full Photo
                      </span>
                    </div>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 2,
            duration: 1,
          }}
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();

              document
                .querySelector('#about')
                ?.scrollIntoView({
                  behavior: 'smooth',
                });
            }}
            className="flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-primary transition-colors"
          >
            <span className="text-xs font-medium tracking-widest uppercase">
              Scroll
            </span>

            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </section>

      {/* Fullscreen Profile Image Viewer */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isImageOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Fullscreen profile photograph"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setIsImageOpen(false)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8 cursor-zoom-out"
              >

                {/* Close Button */}
                <motion.button
                  ref={closeButtonRef}
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{
                    scale: 1.1,
                    rotate: 90,
                  }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsImageOpen(false);
                  }}
                  aria-label="Close fullscreen photo"
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="w-6 h-6" />
                </motion.button>

                {/* Original Full Image */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.85,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.85,
                    y: 20,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: 'easeOut',
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex flex-col items-center justify-center gap-4 max-w-full cursor-default"
                >
                  <img
                    src={profileImage}
                    alt="Dhruv Rupala — Full Profile Photograph"
                    className="block w-auto h-auto max-w-full max-h-[78dvh] object-contain rounded-xl sm:rounded-2xl shadow-2xl"
                    draggable={false}
                  />

                  {/* Image Caption */}
                  <div className="text-center">
                    <h2 className="text-white text-lg sm:text-xl font-semibold">
                      Dhruv Rupala
                    </h2>

                    <p className="text-white/60 text-xs sm:text-sm mt-1">
                      Computer Science Graduate
                    </p>
                  </div>
                </motion.div>

                {/* Closing Instructions */}
                <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 text-center pointer-events-none">
                  <p className="text-white/40 text-xs sm:text-sm">
                    Click outside or press ESC to close
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
