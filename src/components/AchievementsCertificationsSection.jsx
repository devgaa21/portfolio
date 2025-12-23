import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Trophy, Star, Medal, Target, Zap, ChevronRight, ExternalLink, Calendar, Sparkles, Shield, BookOpen } from "lucide-react";

const achievementsData = [
  {
    id: 1,
    title: "National Web Development Champion",
    description: "2nd Place in National Level Web Development Competition out of 500+ participants. Built a fully responsive platform with React, TypeScript, and advanced animations.",
    icon: <Trophy className="w-8 h-8" />,
    year: "2024",
    category: "Competition",
    highlights: ["500+ Participants", "National Level", "React & TypeScript"],
    link: "#",
    featured: true
  },
  {
    id: 2,
    title: "Top Performer - Finari Services",
    description: "Recognized as top performing intern for developing enterprise-level UI components and contributing to production code within tight deadlines.",
    icon: <Star className="w-8 h-8" />,
    year: "2023",
    category: "Professional",
    highlights: ["Enterprise Projects", "Production Code", "Team Collaboration"],
    link: "#",
    featured: true
  },
  {
    id: 3,
    title: "College Coding Challenge Winner",
    description: "1st place in annual coding competition by solving complex algorithms and building a real-time dashboard under time constraints.",
    icon: <Zap className="w-8 h-8" />,
    year: "2023",
    category: "Academic",
    highlights: ["Real-time Dashboard", "Algorithm Mastery", "Time-Constrained"],
    link: "#",
    featured: false
  },
  {
    id: 4,
    title: "Hackathon Innovation Award",
    description: "Awarded for developing an AI-powered accessibility tool that helps visually impaired users navigate web applications.",
    icon: <Target className="w-8 h-8" />,
    year: "2022",
    category: "Innovation",
    highlights: ["AI Integration", "Accessibility Focus", "Social Impact"],
    link: "#",
    featured: false
  }
];

const certificationsData = [
  {
    id: 1,
    title: "Advanced React & TypeScript",
    organization: "Meta - Coursera",
    icon: <Shield className="w-8 h-8" />,
    year: "2024",
    credential: "Credential ID: META-RT-2024",
    skills: ["React Hooks", "TypeScript", "Performance", "Testing"],
    link: "#",
    verified: true,
    featured: true
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    organization: "IBM Skills Network",
    icon: <BookOpen className="w-8 h-8" />,
    year: "2024",
    credential: "Credential ID: IBM-FSWD-2024",
    skills: ["Node.js", "MongoDB", "REST APIs", "Docker"],
    link: "#",
    verified: true,
    featured: true
  },
  {
    id: 3,
    title: "AWS Cloud Practitioner",
    organization: "Amazon Web Services",
    icon: <Award className="w-8 h-8" />,
    year: "2023",
    credential: "Credential ID: AWS-CP-2023",
    skills: ["Cloud Computing", "AWS Services", "Security", "Architecture"],
    link: "#",
    verified: true,
    featured: false
  },
  {
    id: 4,
    title: "UI/UX Design Specialization",
    organization: "Google - Coursera",
    icon: <Medal className="w-8 h-8" />,
    year: "2023",
    credential: "Credential ID: GOOGLE-UIUX-2023",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
    link: "#",
    verified: true,
    featured: false
  },
  {
    id: 5,
    title: "Python for Data Science",
    organization: "IBM",
    icon: <Sparkles className="w-8 h-8" />,
    year: "2022",
    credential: "Credential ID: IBM-PYDS-2022",
    skills: ["Pandas", "NumPy", "Data Visualization", "ML Basics"],
    link: "#",
    verified: true,
    featured: false
  },
  {
    id: 6,
    title: "JavaScript Algorithms & Data Structures",
    organization: "freeCodeCamp",
    icon: <Award className="w-8 h-8" />,
    year: "2022",
    credential: "Credential ID: FCC-JS-2022",
    skills: ["Algorithms", "Data Structures", "ES6+", "Problem Solving"],
    link: "#",
    verified: true,
    featured: false
  }
];

export default function AchievementsCertificationsSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);

  const featuredAchievements = achievementsData.filter(a => a.featured);
  const featuredCertifications = certificationsData.filter(c => c.featured);

  const getCategoryColor = (category) => {
    const colors = {
      'Competition': 'from-orange-500 to-amber-500',
      'Professional': 'from-blue-500 to-cyan-500',
      'Academic': 'from-emerald-500 to-green-500',
      'Innovation': 'from-purple-500 to-pink-500'
    };
    return colors[category] || 'from-gray-500 to-slate-500';
  };

  return (
    <section className="min-h-screen py-20 px-4 md:px-8 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-semibold text-amber-300 tracking-wide">RECOGNITIONS & CREDENTIALS</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Awards
            </span>
            <span className="text-white"> & </span>
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Recognized achievements and verified credentials that demonstrate technical expertise and professional growth
          </p>
        </motion.div>

        {/* Featured Showcase */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">Featured Highlights</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'all' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('achievements')}
                className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'achievements' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
              >
                Achievements
              </button>
              <button
                onClick={() => setActiveTab('certifications')}
                className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'certifications' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
              >
                Certifications
              </button>
            </div>
          </div>

          {/* Featured Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Featured Achievement Cards */}
            {featuredAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onMouseEnter={() => setHoveredCard(`achievement-${achievement.id}`)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 overflow-hidden hover:border-amber-500/50 transition-all duration-500">
                  <div className="absolute top-6 right-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${getCategoryColor(achievement.category)}`}>
                      {achievement.icon}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${getCategoryColor(achievement.category)} text-white text-xs font-bold`}>
                        {achievement.category}
                      </span>
                      <span className="text-gray-400 text-sm flex items-center gap-1">
                        <Calendar size={12} />
                        {achievement.year}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{achievement.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{achievement.description}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {achievement.highlights.map((highlight, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-800/50 border border-gray-700 rounded-lg text-xs text-gray-300">
                          {highlight}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                      <a
                        href={achievement.link}
                        className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors text-sm font-semibold"
                      >
                        View Details
                        <ChevronRight size={16} className={`transition-transform ${hoveredCard === `achievement-${achievement.id}` ? 'translate-x-1' : ''}`} />
                      </a>
                      <Trophy className="w-5 h-5 text-amber-500/50" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Featured Certification Cards */}
            {featuredCertifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index + featuredAchievements.length) * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onMouseEnter={() => setHoveredCard(`cert-${cert.id}`)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 overflow-hidden hover:border-blue-500/50 transition-all duration-500">
                  <div className="absolute top-6 right-6">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500">
                      {cert.icon}
                    </div>
                  </div>
                  
                  {cert.verified && (
                    <div className="absolute top-6 left-6">
                      <span className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full text-white text-xs font-bold flex items-center gap-1">
                        <Shield size={10} />
                        Verified
                      </span>
                    </div>
                  )}
                  
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-gray-400 text-sm flex items-center gap-1">
                        <Calendar size={12} />
                        {cert.year}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{cert.title}</h3>
                    <p className="text-blue-400 font-medium mb-3">{cert.organization}</p>
                    <p className="text-gray-500 text-sm font-mono">{cert.credential}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-900/20 border border-blue-800/30 rounded-lg text-xs text-blue-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                      <a
                        href={cert.link}
                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-semibold"
                      >
                        Verify Certificate
                        <ExternalLink size={16} className={`transition-transform ${hoveredCard === `cert-${cert.id}` ? 'translate-x-1' : ''}`} />
                      </a>
                      <Award className="w-5 h-5 text-blue-500/50" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* All Certifications Grid */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">All Certifications</h2>
            <span className="text-gray-400 text-sm">Showing {certificationsData.length} certifications</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group bg-gradient-to-b from-gray-900/50 to-black/50 border border-gray-800/50 rounded-2xl p-6 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600`}>
                    {cert.icon}
                  </div>
                  {cert.verified && (
                    <Shield size={16} className="text-emerald-500" />
                  )}
                </div>
                
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {cert.title}
                </h4>
                <p className="text-blue-400 text-sm font-medium mb-3">{cert.organization}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400 flex items-center gap-1">
                      <Calendar size={12} />
                      {cert.year}
                    </span>
                    <span className="text-gray-500 text-xs font-mono">{cert.credential.split(':')[0]}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.slice(0, 2).map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-800/50 border border-gray-700 rounded text-xs text-gray-300">
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 2 && (
                      <span className="px-2 py-1 bg-gray-800/50 border border-gray-700 rounded text-xs text-gray-300">
                        +{cert.skills.length - 2} more
                      </span>
                    )}
                  </div>
                  
                  <a
                    href={cert.link}
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium mt-4 pt-4 border-t border-gray-800/50"
                  >
                    View Credential
                    <ChevronRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900 to-black border border-gray-800 rounded-3xl p-8 md:p-12 mb-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                6+
              </div>
              <p className="text-gray-400 mt-2">Certifications</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                4
              </div>
              <p className="text-gray-400 mt-2">Achievements</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                3
              </div>
              <p className="text-gray-400 mt-2">National Level</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                100%
              </div>
              <p className="text-gray-400 mt-2">Verified</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-900/20 via-orange-900/20 to-red-900/20 border border-amber-500/20 p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(251,191,36,0.1),rgba(255,255,255,0))]" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 mb-6">
                <Sparkles size={16} />
                <span className="text-sm font-bold">PROFESSIONAL RECOGNITION</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Continuously Learning & Evolving
              </h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Committed to staying at the forefront of technology through continuous learning and professional development
              </p>
              
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl text-white font-bold text-lg hover:from-amber-500 hover:to-orange-500 hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300"
              >
                View Complete Portfolio
                <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}