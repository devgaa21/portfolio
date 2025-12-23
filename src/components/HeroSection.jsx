import { useState, useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";
import person from '../assets/person.png'
import { Menu, X, ChevronRight, Sparkles, Code, Rocket, ArrowRight, Github, Linkedin, Twitter, Download } from "lucide-react";

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const controls = useAnimationControls();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: <Github size={18} sm:size={20} />, href: "#", color: "hover:text-gray-300" },
    { icon: <Linkedin size={18} sm:size={20} />, href: "#", color: "hover:text-blue-400" },
    { icon: <Twitter size={18} sm:size={20} />, href: "#", color: "hover:text-sky-400" },
  ];

  const skills = [
    { name: "React", level: 92 },
    { name: "TypeScript", level: 88 },
    { name: "Next.js", level: 85 },
    { name: "Tailwind", level: 94 },
  ];

  const startAnimation = async () => {
    await controls.start({
      scale: [1, 1.1, 1],
      transition: { duration: 1 }
    });
  };

  useEffect(() => {
    startAnimation();
    const interval = setInterval(startAnimation, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-gray-950 via-black to-gray-950" id="home">
      {/* Animated Background Elements - Mobile Optimized */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-blue-500/10 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-purple-500/10 rounded-full blur-2xl sm:blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-2xl sm:blur-3xl"></div>
        
        {/* Grid Pattern - Smaller on mobile */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] sm:bg-[size:50px_50px]"></div>
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8 order-2 lg:order-1"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/30">
              <Code size={14} sm:size={16} className="text-blue-400" />
              <span className="text-xs sm:text-sm font-medium text-blue-300">Software Developer</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="block text-gray-300">Hello, I'm</span>
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Shaik Munaf 
              </span>
              <span className="block text-gray-400 mt-1 sm:mt-2">Sharif</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl">
              A Passionate Computer Science Engineering Student & Aspiring Software Developer who loves building modern web applications, solving problems, and turning ideas into real-world projects.
            </p>

            {/* CTA Buttons - Stack on mobile */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl text-white font-bold text-base sm:text-lg hover:shadow-xl sm:hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300"
              >
                View My Work
                <ArrowRight size={16} sm:size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 font-bold text-base sm:text-lg hover:border-blue-500/50 hover:text-white transition-all duration-300"
              >
                <Download size={16} sm:size={20} />
                Download CV
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-6 sm:pt-8">
              <span className="text-gray-500 text-sm sm:text-base">Follow me</span>
              <div className="flex gap-3 sm:gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className={`p-2.5 sm:p-3 bg-gray-800/50 border border-gray-700 rounded-lg ${social.color} transition-all duration-300`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Stats - Mobile Optimized */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 sm:pt-8">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-400">8+</div>
                <div className="text-xs sm:text-sm text-gray-400">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-cyan-400">2</div>
                <div className="text-xs sm:text-sm text-gray-400">Hackathons</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-emerald-400">1</div>
                <div className="text-xs sm:text-sm text-gray-400">Internship</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-purple-400">100%</div>
                <div className="text-xs sm:text-sm text-gray-400">Satisfaction</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Profile & Skills */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-1 lg:order-2"
          >
            {/* Main Profile Container */}
            <div className="relative group">
              {/* Outer Glow - Smaller on mobile */}
              <div className="absolute -inset-2 sm:-inset-3 md:-inset-4 bg-gradient-to-r from-blue-600 via-cyan-600 to-emerald-600 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl opacity-20 group-hover:opacity-30 transition duration-700"></div>
              
              {/* Profile Card */}
              <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden">
                {/* Profile Image */}
                <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
                  <img
                    src={person}
                    alt="Shaik Davood Basha"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  
                  {/* Floating Badge - Mobile Optimized */}
                  <motion.div
                    animate={controls}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl blur-md"></div>
                      <div className="relative bg-gray-900 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl border border-gray-700">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <Rocket size={14} sm:size={16} className="text-cyan-400" />
                          <span className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap">Aspiring Software Engineer</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Skills Section */}
                <div className="p-4 sm:p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
                    <h3 className="text-lg sm:text-xl font-bold text-white">Core Skills</h3>
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-cyan-400">
                      <Sparkles size={12} sm:size={14} />
                      <span>Expert Level</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 sm:space-y-4">
                    {skills.map((skill, index) => (
                      <div key={skill.name} className="space-y-1.5 sm:space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-300 text-sm sm:text-base font-medium">{skill.name}</span>
                          <span className="text-cyan-400 text-sm sm:text-base font-bold">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 sm:h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1.5, delay: 0.5 + index * 0.2 }}
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements - Hidden on very small screens */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="hidden sm:block absolute -top-6 -left-6 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl sm:rounded-2xl blur-lg"
            />
            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="hidden sm:block absolute -bottom-6 -right-6 w-14 h-14 sm:w-20 sm:h-20 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl sm:rounded-2xl blur-lg"
            />
          </motion.div>
        </div>

        {/* Scroll Indicator - Hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
        >
          <div className="flex flex-col items-center">
            <span className="text-sm text-gray-500 mb-2">Scroll down</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center"
            >
              <div className="w-1 h-3 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full mt-2"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}