import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Terminal,
  ExternalLink,
  Code2,
  Cpu,
  Globe,
  Zap,
} from "lucide-react";
import { cn } from "../lib/utils";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-bg/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <Terminal className="w-5 h-5 text-bg" />
        </div>
        <span className="font-display font-bold text-xl tracking-tighter uppercase">
          Kshitij.J
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/60">
        {["Work", "Skills", "About", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-accent transition-colors duration-300 hover:scale-150 hover:underline"
          >
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <motion.a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cursor-pointer px-4 py-2 bg-white text-bg text-xs font-bold uppercase tracking-widest rounded-full inline-block"
        >
          Let's Talk
        </motion.a>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden">
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-accent/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="flex flex-col md:flex-row items-center md:items-end justify-between gap-12"
        >
          <div className="flex-1">
            <span className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-6">
              Full Stack Developer & Designer
            </span>

            <h1 className="text-[12vw] md:text-[8vw] leading-[0.85] font-display font-black uppercase tracking-tighter mb-8 max-w-2xl">
              Kshitij <br />
              <span className="text-accent">Jaiswal</span> <br />
              Portfolio
            </h1>

            <div className="flex flex-col md:flex-row md:items-center justify-start gap-8">
              <p className="max-w-md text-lg text-white/50 font-light leading-relaxed">
                Full Stack Developer specializing in building scalable web
                applications and integrating Machine Learning models for
                intelligent user experiences.
              </p>

              <div className="flex gap-6">
                {[
                  { Icon: Github, href: "https://github.com/kshitijdev24" },
                  {
                    Icon: Linkedin,
                    href: "https://www.linkedin.com/in/kshitij-jaiswal-nov02/",
                  },
                  { Icon: Mail, href: "mailto:kshitij.chetan030174@gmail.com" },
                ].map(({ Icon, href }, i) => (
                  <motion.a
                    key={i}
                    href={href}
                    {...(href.startsWith("mailto:")
                      ? {}
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    whileHover={{ y: -5, color: "#00ff00" }}
                    className="text-white/40 transition-colors"
                  >
                    <Icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center md:justify-end relative">
            <div className="relative w-100 h-100 md:w-100 md:h-100">
               <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full" />
               <img 
                 src="/profile.png" 
                 alt="Kshitij Jaiswal" 
                 className="relative z-10 w-full h-full object-contain filter drop-shadow-2xl"
               />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/20">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
};

const ProjectCard = ({ title, category, image, tags, link }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative aspect-[4/5] bg-white/5 rounded-2xl overflow-hidden border border-white/10"
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-80" />

      <div className="absolute bottom-0 left-0 right-0 p-8">
        <span className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2 block">
          {category}
        </span>
        <h3 className="text-3xl font-display font-bold uppercase tracking-tight mb-4">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] uppercase tracking-widest px-2 py-1 bg-white/10 border border-white/10 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest group/btn">
          View Project{" "}
          <ExternalLink className="w-4 h-4 group-hover/btn:text-accent transition-colors" />
        </a>
      </div>
    </motion.div>
  );
};

const Stats = () => {
  const stats = [
    { label: "Projects Completed", value: "04+" },
    { label: "B.Tech Graduation", value: "2026" },
    { label: "Internship", value: "UVigo" },
    { label: "Cups of Coffee", value: "1.2k" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-20 border-t border-white/5">
      {stats.map((stat, i) => (
        <div key={i} className="flex flex-col gap-2">
          <span className="text-5xl md:text-7xl font-display font-black text-white/10 group-hover:text-accent transition-colors duration-500 hover:text-white hover:scale-110">
            {stat.value}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white font-bold">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
};

const Experience = () => {
  const experiences = [
    {
      year: "2025 - Present",
      role: "Web Development Intern",
      company: "UVigo (Remote)",
      desc: "Spearheaded UI/UX development for 4+ itinerary segments using React and Firebase. Designed responsive booking flows and improved navigation by restructuring information hierarchy.",
    },
    {
      year: "2022 - 2026",
      role: "B.Tech in Computer Science",
      company: "Bharati Vidyapeeth’s College of Engineering",
      desc: "Focusing on core computer science principles, data structures, and full stack development.",
    },
  ];

  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/3">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
            Experience
          </span>
          <h2 className="text-6xl font-display font-black uppercase tracking-tighter mb-8">
            My <br /> Journey
          </h2>
          <p className="text-white/40 leading-relaxed">
            Over the years, I've worked with diverse teams and technologies,
            always striving to bridge the gap between design and engineering.
          </p>
        </div>

        <div className="lg:w-2/3 flex flex-col gap-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex gap-8 pb-12 border-b border-white/5 last:border-0"
            >
              <span className="text-4xl md:text-6xl font-display font-black text-white/10 group-hover:text-accent transition-colors duration-500">
                {exp.year}
              </span>
              <div className="flex-1">
                <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-2">
                  {exp.role}
                </h3>
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-4 block">
                  {exp.company}
                </span>
                <p className="text-white/40 text-sm leading-relaxed max-w-lg">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Ayurveda Wellness Platform",
      category: "Full Stack + ML",
      image: "https://picsum.photos/seed/ayurveda/800/1000",
      tags: ["React+Vite", "Node.js", "Python ML", "TensorFlow"],
      link: "https://auyr.netlify.app",
    },
    {
      title: "Spot It - Hyperlocal Platform",
      category: "MERN Stack",
      image: "https://picsum.photos/seed/hyperlocal/800/1000",
      tags: ["MongoDB", "Express", "React", "Node", "Python"],
      link: "https://github.com/kshitijdev24/spot-it",
    },
    {
      title: "Acadlytic - Management System",
      category: "EdTech",
      image: "https://picsum.photos/seed/acadlytic/800/1000",
      tags: ["React", "Node.js", "MongoDB"],
      link: "https://github.com/kshitijdev24/acadlytic",
    },
    {
      title: "Freelance Marketplace",
      category: "E-commerce",
      image: "https://picsum.photos/seed/freelance/800/1000",
      tags: ["MERN", "Stripe", "Render", "Vercel"],
      link: "https://freelancer-app-umber.vercel.app/",
    },
  ];

  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
        <div>
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
            Selected Work
          </span>
          <h2 className="text-6xl md:text-8xl font-display font-black uppercase tracking-tighter">
            Featured <br /> Projects
          </h2>
        </div>
        <p className="max-w-xs text-white/40 text-xl leading-relaxed hover:text-accent">
          A collection of projects that push the boundaries of web technology
          and design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    {
      icon: Code2,
      title: "Frontend",
      desc: "React.js, Redux, Tailwind CSS, Bootstrap",
    },
    {
      icon: Cpu,
      title: "Backend",
      desc: "Node.js, Express.js, REST APIs, Firebase",
    },
    {
      icon: Globe,
      title: "Languages",
      desc: "Java, Python, JavaScript, C++, SQL, Kotlin",
    },
    {
      icon: Zap,
      title: "DevOps & DB",
      desc: "MongoDB, MySQL, Git, GitHub, Render, Vercel",
    },
  ];

  return (
    <section id="skills" className="py-32 bg-white/5 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-bg transition-all duration-500">
                <skill.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-2">
                {skill.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {skill.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-32 px-6 max-w-7xl mx-auto w-full text-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative py-20 px-8 bg-accent rounded-[3rem] overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.2)_100%)]" />

        <h2 className="relative z-10 text-5xl md:text-8xl font-display font-black uppercase tracking-tighter text-bg mb-8">
          Have a project <br /> in mind?
        </h2>

        <motion.a
          href="https://docs.google.com/forms/d/e/1FAIpQLScs3PoxVRffps3Q1XNG7tVMsOdo6s6ybNagygejn0bBQ_RdcQ/viewform?usp=sharing&ouid=106448304005888664664"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative z-10 px-12 py-6 bg-bg text-white text-xl font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-bg transition-colors duration-300 inline-block"
        >
         Get in Touch
        </motion.a>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-accent" />
          <span className="font-display font-bold text-lg tracking-tighter uppercase">
            Kshitij Jaiswal
          </span>
        </div>

        <p className="text-white text-[15px] uppercase tracking-[0.2em]">
          © 2026 DevFlow Studio. All rights reserved.
        </p>

        <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-white/40">
          <a href="https://x.com/Kshitij87059460" className="hover:text-accent transition-colors">
            Twitter
          </a>
          <a href="https://github.com/kshitijdev24" className="hover:text-accent transition-colors">
            Github
          </a>
          {/* <a href="#" className="hover:text-accent transition-colors">
            Dribbble
          </a> */}
        </div>
      </div>
    </footer>
  );
};

const Marquee = () => {
  return (
    <div className="py-12 bg-accent overflow-hidden whitespace-nowrap border-y border-bg">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-12 items-center"
      >
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter text-bg"
          >
            Available for Freelance • Open to Collaboration • Based in Noida •
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest("button, a")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering
          ? "rgba(0, 255, 0, 0.3)"
          : "rgba(0, 255, 0, 1)",
      }}
      transition={{ type: "spring", damping: 20, stiffness: 250, mass: 0.5 }}
      className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
    />
  );
};

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-accent text-bg rounded-full flex items-center justify-center shadow-lg cursor-pointer"
    >
      <Zap className="w-6 h-6 fill-current" />
    </motion.button>
  );
};

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-bg selection:bg-accent selection:text-bg cursor-none">
      <CustomCursor />
      <BackToTop />
      <Navbar />
      <main>
        <Hero />
        <div className="max-w-7xl mx-auto px-6 w-full">
          <Stats />
        </div>
        <Marquee />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
