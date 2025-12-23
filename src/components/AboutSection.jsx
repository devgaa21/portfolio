import React, { useState } from "react";
import person from '../assets/person.png'
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Download,
  Award,
  Briefcase,
  GraduationCap,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Code,
  Palette,
  Server,
  Users,
  Rocket,
  Star,
} from "lucide-react";

export default function AboutSection({
  imageUrl = person,
  name = "Shaik Munaf Sharif",
  role = "Software Developer",
  location = "Andhra Pradesh, India",
  email = "shaikmunaf@gmail.com",
  phone = "+91 919xxxxxxx",
  bio = "I am currently pursuing my Bachelor's degree in Computer Science Engineering and have a strong passion for technology and problem-solving. I enjoy developing modern web applications and exploring new tools and frameworks in the web development ecosystem.",
  stats = [
    {
      label: "Projects Completed",
      value: "8+",
      icon: <Briefcase size={18} sm:size={20} />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Internships",
      value: "1",
      icon: <Award size={18} sm:size={20} />,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Hackathons",
      value: "2",
      icon: <Rocket size={18} sm:size={20} />,
      color: "from-orange-500 to-amber-500",
    },
    {
      label: "Education",
      value: "AI ",
      icon: <GraduationCap size={18} sm:size={20} />,
      color: "from-emerald-500 to-green-500",
    },
  ],
  skills = [
    {
      name: "React/Next.js",
      level: 92,
      category: "Frontend",
      icon: <Code size={14} sm:size={16} />,
    },
    {
      name: "TypeScript",
      level: 88,
      category: "Frontend",
      icon: <Code size={14} sm:size={16} />,
    },
    {
      name: "Tailwind CSS",
      level: 94,
      category: "Frontend",
      icon: <Palette size={14} sm:size={16} />,
    },
    {
      name: "Node.js",
      level: 75,
      category: "Backend",
      icon: <Server size={14} sm:size={16} />,
    },
    {
      name: "MongoDB",
      level: 70,
      category: "Backend",
      icon: <Server size={14} sm:size={16} />,
    },
    {
      name: "Figma",
      level: 85,
      category: "Design",
      icon: <Palette size={14} sm:size={16} />,
    },
    {
      name: "Git/GitHub",
      level: 90,
      category: "Tools",
      icon: <Code size={14} sm:size={16} />,
    },
    {
      name: "UI/UX Design",
      level: 82,
      category: "Design",
      icon: <Palette size={14} sm:size={16} />,
    },
  ],
  education = "B.Tech in Computer Science(AI) - Expected 2027",
  resumeUrl = "#",
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState(null);

  // Group skills by category
  const skillCategories = skills.reduce((acc, skill) => {
    const category = skill.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {});

  const allCategories = ["All", ...Object.keys(skillCategories)];
  const filteredSkills =
    activeCategory === "All" ? skills : skillCategories[activeCategory] || [];

  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-to-b from-gray-950 via-black to-gray-950 py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
      {/* Animated Background - Mobile Optimized */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-blue-500/10 rounded-full blur-2xl sm:blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-2xl sm:blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-cyan-500/10 rounded-full blur-2xl sm:blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header - Mobile Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16 px-2"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-6 sm:py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-4 sm:mb-6">
            <Sparkles size={14} sm:size={16} className="text-blue-400" />
            <span className="text-xs sm:text-sm font-semibold text-blue-300">
              PROFESSIONAL PROFILE
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              About
            </span>
            <span className="text-white"> Me</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto px-2 sm:px-0">
            Passionate developer crafting digital experiences with modern
            technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
          {/* Left Column - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative group">
              {/* Glow Effect - Smaller on mobile */}
              <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl sm:rounded-3xl blur-lg sm:blur-xl opacity-25 group-hover:opacity-40 transition duration-500"></div>

              <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 overflow-hidden">
                {/* Profile Image */}
                <div className="relative mb-6 sm:mb-8">
                  <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 mx-auto">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-lg sm:blur-xl"></div>
                    <div className="relative rounded-xl overflow-hidden border-4 border-gray-800 shadow-xl sm:shadow-2xl">
                      <img
                        src={imageUrl}
                        alt={name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg sm:rounded-2xl flex items-center justify-center shadow-lg sm:shadow-xl">
                      <Sparkles size={18} sm:size={24} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Personal Info */}
                <div className="text-center mb-6 sm:mb-8">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-3">
                    {name}
                  </h2>
                  <p className="text-cyan-400 font-semibold text-base sm:text-lg mb-3 sm:mb-4">
                    {role}
                  </p>

                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-center gap-2 text-gray-400 text-sm sm:text-base">
                      <MapPin size={16} sm:size={18} className="text-blue-400" />
                      <span>{location}</span>
                    </div>
                    <div className="text-gray-300 text-sm sm:text-base">{education}</div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group"
                  >
                    <div className="p-1.5 sm:p-2 bg-blue-500/20 rounded-lg">
                      <Mail size={16} sm:size={20} className="text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm text-gray-400">Email</p>
                      <p className="text-white font-medium text-sm sm:text-base group-hover:text-blue-300 transition-colors truncate">
                        {email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${phone}`}
                    className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 group"
                  >
                    <div className="p-1.5 sm:p-2 bg-cyan-500/20 rounded-lg">
                      <Phone size={16} sm:size={20} className="text-cyan-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm text-gray-400">Phone</p>
                      <p className="text-white font-medium text-sm sm:text-base group-hover:text-cyan-300 transition-colors">
                        {phone}
                      </p>
                    </div>
                  </a>
                </div>

                {/* Resume Button */}
                <a
                  href={resumeUrl}
                  className="w-full group flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-bold text-base sm:text-lg hover:from-blue-500 hover:to-cyan-500 hover:shadow-xl sm:hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300"
                >
                  <Download size={18} sm:size={22} />
                  Download Resume
                  <ChevronRight
                    size={14} sm:size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="space-y-6 sm:space-y-8">
              {/* Bio Section */}
              <div className="relative group">
                <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl sm:rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8">
                  <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl">
                      <Users size={20} sm:size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">
                        Professional Profile
                      </h3>
                      <p className="text-blue-400 text-xs sm:text-sm">
                        Aspiring Software Developer & AI Enthusiast
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">{bio}</p>
                </div>
              </div>

              {/* Stats Grid - Mobile Optimized */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    whileHover={{ y: -5 }}
                    className="group relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 hover:border-blue-500/50 transition-all duration-500"
                  >
                    <div
                      className={`absolute top-2 right-2 sm:top-4 sm:right-4 p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${stat.color}`}
                    >
                      {stat.icon}
                    </div>
                    <div className="mb-1 sm:mb-2 pr-12 sm:pr-16">
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                        {stat.value}
                      </div>
                      <p className="text-gray-400 text-xs sm:text-sm">{stat.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Skills Section */}
              <div className="relative group">
                <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl sm:rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-gray-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6 md:mb-8">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Technical Skills
                    </h3>
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-400">
                      <Star size={12} sm:size={14} className="text-yellow-500" />
                      <span>Expert Level</span>
                    </div>
                  </div>

                  {/* Category Filter - Scrollable on mobile */}
                  <div className="flex overflow-x-auto pb-2 mb-4 sm:mb-6 md:mb-8 scrollbar-hide">
                    <div className="flex gap-2 min-w-max">
                      {allCategories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setActiveCategory(category)}
                          className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all duration-300 whitespace-nowrap ${
                            activeCategory === category
                              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm sm:text-base"
                              : "bg-gray-800 text-gray-400 text-sm sm:text-base hover:bg-gray-700 hover:text-white"
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <AnimatePresence mode="wait">
                      {filteredSkills.map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className="group relative bg-gray-800/30 border border-gray-700 rounded-xl p-3 sm:p-4 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-500"
                        >
                          <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="p-1.5 sm:p-2 bg-purple-500/20 rounded-lg">
                                {skill.icon}
                              </div>
                              <span className="font-medium text-white text-sm sm:text-base truncate max-w-[120px] sm:max-w-none">
                                {skill.name}
                              </span>
                            </div>
                            <span className="text-purple-400 font-bold text-sm sm:text-base">
                              {skill.level}%
                            </span>
                          </div>

                          {/* Progress Bar */}
                          <div className="h-1.5 sm:h-2 bg-gray-700 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                              className={`h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 ${
                                hoveredSkill === skill.name
                                  ? "shadow-lg shadow-purple-500/50"
                                  : ""
                              }`}
                            />
                          </div>

                          {/* Category Badge */}
                          <div className="absolute -top-2 right-3 sm:right-4">
                            <span className="px-2 py-1 bg-gray-900 border border-gray-700 rounded-full text-xs text-gray-400 whitespace-nowrap">
                              {skill.category}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Call to Action (Commented out - but mobile optimized if uncommented)
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-gradient-to-r from-blue-600/90 to-purple-600/90 rounded-3xl p-8 md:p-12 overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
                  <div className="relative z-10 text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      Ready to Transform Your Vision into Reality?
                    </h3>
                    <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                      Let's collaborate on innovative solutions that drive results and create exceptional user experiences
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <a
                        href={`mailto:${email}`}
                        className="group flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 hover:shadow-2xl transition-all duration-300"
                      >
                        <Mail size={20} />
                        Start a Project
                        <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                      <a
                        href="#projects"
                        className="group flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300"
                      >
                        <Briefcase size={20} />
                        View My Work
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              */}
            </div>
          </motion.div>
        </div>

        {/* Expertise Tags - Mobile Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3 overflow-hidden"
        >
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-300 text-xs sm:text-sm font-medium whitespace-nowrap">
            React & Next.js
          </span>
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-300 text-xs sm:text-sm font-medium whitespace-nowrap">
            TypeScript
          </span>
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-xs sm:text-sm font-medium whitespace-nowrap">
            Tailwind CSS
          </span>
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-pink-500/10 border border-pink-500/30 rounded-full text-pink-300 text-xs sm:text-sm font-medium whitespace-nowrap">
            UI/UX Design
          </span>
          <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-300 text-xs sm:text-sm font-medium whitespace-nowrap">
            Full Stack
          </span>
        </motion.div>
      </div>
    </section>
  );
}