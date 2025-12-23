import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Star,
  Eye,
  Code2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const dummyProjects = [
  {
    id: 1,
    title: "AI-Powered Portfolio Website",
    description:
      "A futuristic portfolio built using React, Tailwind, and Framer Motion with advanced animations, 3D effects, and AI‑generated content. Features real-time AI content generation and interactive 3D elements.",
    tech: ["React", "Tailwind", "Framer Motion", "GPT-4 API", "Three.js"],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    github: "https://github.com/yourprofile/project1",
    demo: "https://your-demo-link.com",
    featured: true,
    category: "Web Development",
    highlights: ["AI Integration", "3D Graphics", "Real-time Updates"],
  },
  {
    id: 2,
    title: "E-Commerce Clothing Store",
    description:
      "A complete e-commerce platform with advanced filtering, real-time inventory, secure payments, and AR try-on features. Built with modern web technologies for optimal performance.",
    tech: ["Next.js", "TypeScript", "Stripe", "MongoDB", "AWS"],
    image:
      "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=1600&q=80",
    github: "https://github.com/yourprofile/project2",
    demo: "https://your-demo-link.com",
    featured: true,
    category: "E-Commerce",
    highlights: ["AR Try-on", "Real-time Inventory", "Secure Payments"],
  },
  {
    id: 3,
    title: "Job Portal Dashboard",
    description:
      "A comprehensive job portal with AI-powered matching, real-time notifications, and advanced analytics dashboard. Built for scalability and optimal user experience.",
    tech: ["React", "Node.js", "PostgreSQL", "Redis", "WebSockets"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
    github: "https://github.com/yourprofile/project3",
    demo: "https://your-demo-link.com",
    featured: false,
    category: "Dashboard",
    highlights: ["AI Matching", "Real-time Notifications", "Analytics"],
  },
  {
    id: 4,
    title: "Health & Fitness Tracker",
    description:
      "A mobile-first fitness application with workout tracking, nutrition logging, and AI-powered recommendations. Integrated with wearable devices for real-time data.",
    tech: ["React Native", "GraphQL", "Firebase", "TensorFlow.js"],
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1600&q=80",
    github: "https://github.com/yourprofile/project4",
    demo: "https://your-demo-link.com",
    featured: false,
    category: "Mobile App",
    highlights: [
      "AI Recommendations",
      "Wearable Integration",
      "Real-time Tracking",
    ],
  },
  {
    id: 5,
    title: "Real Estate Platform",
    description:
      "Virtual tour platform for real estate with 360° views, AI property valuation, and blockchain-based contracts. Revolutionizing property viewing experience.",
    tech: ["React", "WebGL", "Solidity", "IPFS", "AI/ML"],
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    github: "https://github.com/yourprofile/project5",
    demo: "https://your-demo-link.com",
    featured: true,
    category: "Real Estate",
    highlights: ["360° Virtual Tours", "AI Valuation", "Blockchain Contracts"],
  },
  {
    id: 6,
    title: "Education Platform",
    description:
      "Interactive learning platform with video courses, AI tutoring, and collaborative features. Personalized learning paths and progress tracking.",
    tech: ["Vue.js", "Django", "WebRTC", "AI/ML", "Docker"],
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1600&q=80",
    github: "https://github.com/yourprofile/project6",
    demo: "https://your-demo-link.com",
    featured: false,
    category: "EdTech",
    highlights: ["AI Tutoring", "Collaborative Learning", "Progress Analytics"],
  },
];

export default function ProjectsSection({ projects = dummyProjects }) {
  const [activeProject, setActiveProject] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length
    );
  };

  return (
    <section
      id="projects"
      className="min-h-screen py-10 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-slate-950 to-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header - Improved mobile responsiveness */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-12 md:mb-16 px-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 mb-4 md:mb-6">
            <Star size={14} className="text-yellow-400" />
            <span className="text-xs md:text-sm font-medium text-blue-300">
              PORTFOLIO SHOWCASE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 px-2">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured
            </span>
            <span className="text-white"> Projects</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
            Explore my innovative solutions that blend cutting-edge technology
            with exceptional user experiences
          </p>
        </motion.div>

        {/* Featured Projects Carousel - Mobile optimized */}
        <div className="relative mb-16 md:mb-24">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-transparent to-purple-900/20 rounded-2xl lg:rounded-3xl" />

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-8 items-center bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-xl rounded-2xl lg:rounded-3xl p-4 sm:p-6 md:p-8 border border-slate-800/50"
              >
                {/* Project Image - Mobile optimized */}
                <div className="relative group w-full order-1 lg:order-1">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl lg:rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  <img
                    src={featuredProjects[currentIndex].image}
                    alt={featuredProjects[currentIndex].title}
                    className="relative rounded-xl lg:rounded-2xl w-full h-48 sm:h-64 md:h-80 object-cover shadow-2xl group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl lg:rounded-2xl" />
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="px-2 py-1 sm:px-3 sm:py-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white text-xs sm:text-sm font-semibold">
                      {featuredProjects[currentIndex].category}
                    </span>
                  </div>
                </div>

                {/* Project Details - Mobile optimized */}
                <div className="space-y-4 md:space-y-6 order-2 lg:order-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                      {featuredProjects[currentIndex].title}
                    </h3>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {featuredProjects[currentIndex].highlights
                        .slice(0, 2)
                        .map((highlight, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-500/10 border border-blue-500/30 rounded-lg text-xs text-blue-300 whitespace-nowrap"
                          >
                            {highlight}
                          </span>
                        ))}
                      {featuredProjects[currentIndex].highlights.length > 2 && (
                        <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/30 rounded-lg text-xs text-blue-300">
                          +
                          {featuredProjects[currentIndex].highlights.length - 2}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
                    {featuredProjects[currentIndex].description}
                  </p>

                  {/* Tech Stack - Mobile optimized */}
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Code2 size={16} sm:size={20} />
                      <span className="font-semibold text-sm sm:text-base">
                        Tech Stack
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {featuredProjects[currentIndex].tech.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 sm:px-3 py-1 sm:py-2 bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-lg text-slate-300 hover:border-blue-500/50 hover:text-white transition-all duration-300 text-xs sm:text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons - Stack on mobile */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2 md:pt-4">
                    <a
                      href={featuredProjects[currentIndex].github}
                      className="flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl hover:border-blue-500 hover:from-blue-900/20 hover:to-purple-900/20 transition-all duration-300 group"
                    >
                      <Github
                        size={16}
                        sm:size={20}
                        className="group-hover:text-white"
                      />
                      <span className="font-semibold text-sm sm:text-base">
                        View Code
                      </span>
                    </a>
                    <a
                      href={featuredProjects[currentIndex].demo}
                      className="flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:from-blue-500 hover:to-purple-500 hover:shadow-xl sm:hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 group"
                    >
                      <Eye size={16} sm:size={20} />
                      <span className="font-semibold text-sm sm:text-base">
                        Live Demo
                      </span>
                      <ExternalLink
                        size={14}
                        sm:size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Controls - Mobile optimized */}
            <div className="absolute -bottom-4 sm:-bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4 sm:gap-8 items-center">
              <button
                onClick={handlePrev}
                className="p-2 sm:p-3 rounded-full bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 hover:border-blue-500 hover:bg-blue-900/20 transition-all duration-300"
                aria-label="Previous project"
              >
                <ChevronLeft size={20} sm:size={24} className="text-white" />
              </button>

              <div className="flex gap-1 sm:gap-2">
                {featuredProjects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? "w-4 sm:w-8 bg-gradient-to-r from-blue-500 to-purple-500"
                        : "bg-slate-700 hover:bg-slate-600"
                    }`}
                    aria-label={`Go to project ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="p-2 sm:p-3 rounded-full bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 hover:border-blue-500 hover:bg-blue-900/20 transition-all duration-300"
                aria-label="Next project"
              >
                <ChevronRight size={20} sm:size={24} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Other Projects Grid - Mobile optimized */}
        <div className="space-y-8 md:space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center px-2"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4">
              More{" "}
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h3>
            <p className="text-sm sm:text-base text-slate-400">
              Additional projects showcasing diverse skills and technologies
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -6 }}
                className="group bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-xl md:rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-500"
              >
                {/* Project Image */}
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-gradient-to-r from-emerald-600 to-green-600 rounded-full text-white text-xs font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                  <div className="space-y-1 sm:space-y-2">
                    <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {project.tech.slice(0, 2).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-slate-800/50 border border-slate-700 rounded-lg text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 2 && (
                      <span className="px-2 py-1 bg-slate-800/50 border border-slate-700 rounded-lg text-xs text-slate-300">
                        +{project.tech.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 sm:gap-3 pt-1 sm:pt-2">
                    <a
                      href={project.github}
                      className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-slate-800/30 border border-slate-700 rounded-lg hover:border-blue-500 hover:bg-blue-900/20 transition-all duration-300 text-xs sm:text-sm"
                    >
                      <Github size={12} sm:size={16} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-green-600 rounded-lg hover:from-emerald-500 hover:to-green-500 transition-all duration-300 text-xs sm:text-sm font-semibold"
                    >
                      <Eye size={12} sm:size={16} />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section - Mobile optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12 md:mt-20 text-center"
        >
          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 border border-blue-500/20 p-6 sm:p-8 md:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
                Ready to Build Something Amazing?
              </h3>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                Let's collaborate on your next project and create something
                extraordinary together
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-bold text-base sm:text-lg hover:from-blue-500 hover:to-purple-500 hover:shadow-xl sm:hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300"
              >
                Start a Project
                <ExternalLink size={16} sm:size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
