import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send, CheckCircle, Sparkles, Globe, Calendar } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="relative min-h-screen py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-slate-950 via-purple-950/30 to-black overflow-hidden" id="contact">
      {/* Background Elements - Mobile Optimized */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-4 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-500/10 rounded-full blur-xl sm:blur-2xl md:blur-3xl"></div>
        <div className="absolute bottom-20 right-4 sm:right-10 w-64 h-64 sm:w-96 sm:h-96 bg-blue-500/10 rounded-full blur-xl sm:blur-2xl md:blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-40 h-40 sm:w-64 sm:h-64 bg-cyan-500/10 rounded-full blur-xl sm:blur-2xl md:blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header - Mobile Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-10 sm:mb-16 px-2"
        >
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-4 sm:py-1.5 md:px-6 md:py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-4 sm:mb-6">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
            <span className="text-xs sm:text-sm font-semibold text-purple-300 tracking-wide">LET'S CONNECT</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto px-2 sm:px-0">
            Ready to bring your ideas to life? Let's collaborate on something amazing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {/* Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-4 sm:space-y-6"
          >
            {/* Contact Card 1 */}
            <div className="group relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover:border-purple-500/50 transition-all duration-500">
              <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
              </div>
              
              <div className="pt-8 sm:pt-10 md:pt-8">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 md:mb-4">Email Me</h3>
                <a 
                  href="mailto:shaikmunaf@gmail.com" 
                  className="text-purple-300 hover:text-purple-200 text-base sm:text-lg font-medium transition-colors break-words"
                >
                  shaikmunaf@gmail.com
                </a>
                <p className="text-slate-400 text-xs sm:text-sm mt-2 sm:mt-3">
                  Typically respond within 24 hours
                </p>
              </div>
            </div>

            {/* Contact Card 2 */}
            <div className="group relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover:border-blue-500/50 transition-all duration-500">
              <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
              </div>
              
              <div className="pt-8 sm:pt-10 md:pt-8">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 md:mb-4">Call Me</h3>
                <a 
                  href="tel:+919876543210" 
                  className="text-blue-300 hover:text-blue-200 text-base sm:text-lg font-medium transition-colors"
                >
                  +91 98765 43210
                </a>
                <p className="text-slate-400 text-xs sm:text-sm mt-2 sm:mt-3">
                  Available Mon-Fri, 9AM-6PM IST
                </p>
              </div>
            </div>

            {/* Contact Card 3 */}
            <div className="group relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover:border-cyan-500/50 transition-all duration-500">
              <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
              </div>
              
              <div className="pt-8 sm:pt-10 md:pt-8">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 md:mb-4">Location</h3>
                <p className="text-cyan-300 text-base sm:text-lg font-medium">
                  Nellore, Andhra Pradesh
                </p>
                <p className="text-slate-400 text-xs sm:text-sm mt-2 sm:mt-3">
                  Open to remote and on-site opportunities
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-bold text-white mb-3 sm:mb-4">Connect With Me</h3>
              <div className="flex gap-2 sm:gap-3 md:gap-4">
                <a 
                  href="https://github.com/shaikmunaf" 
                  className="flex-1 flex flex-col items-center p-3 sm:p-4 bg-slate-800/30 border border-slate-700 rounded-lg sm:rounded-xl hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 group"
                >
                  <Github className="w-5 h-5 sm:w-6 sm:h-6 text-slate-300 group-hover:text-white mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm text-slate-400 group-hover:text-white">GitHub</span>
                </a>
                <a 
                  href="https://linkedin.com/in/shaikmunaf" 
                  className="flex-1 flex flex-col items-center p-3 sm:p-4 bg-slate-800/30 border border-slate-700 rounded-lg sm:rounded-xl hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group"
                >
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-slate-300 group-hover:text-white mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm text-slate-400 group-hover:text-white">LinkedIn</span>
                </a>
                <a 
                  href="https://twitter.com/shaikmunaf" 
                  className="flex-1 flex flex-col items-center p-3 sm:p-4 bg-slate-800/30 border border-slate-700 rounded-lg sm:rounded-xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 group"
                >
                  <Twitter className="w-5 h-5 sm:w-6 sm:h-6 text-slate-300 group-hover:text-white mb-1 sm:mb-2" />
                  <span className="text-xs sm:text-sm text-slate-400 group-hover:text-white">Twitter</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-2"
          >
            <div className="relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 overflow-hidden">
              {/* Success Message */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-green-900/20 backdrop-blur-sm flex flex-col items-center justify-center z-20 p-4"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                    <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2">Message Sent!</h3>
                  <p className="text-emerald-300 text-sm sm:text-base">I'll get back to you soon</p>
                </motion.div>
              )}

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">Send a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="text-sm font-medium text-slate-300">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-900/50 border border-slate-700 rounded-lg sm:rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500 text-sm sm:text-base"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="space-y-1.5 sm:space-y-2">
                    <label className="text-sm font-medium text-slate-300">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-900/50 border border-slate-700 rounded-lg sm:rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500 text-sm sm:text-base"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-sm font-medium text-slate-300">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-900/50 border border-slate-700 rounded-lg sm:rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500 text-sm sm:text-base"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label className="text-sm font-medium text-slate-300">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-900/50 border border-slate-700 rounded-lg sm:rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500 text-sm sm:text-base resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg sm:rounded-xl text-white font-bold text-base sm:text-lg hover:from-purple-500 hover:to-pink-500 hover:shadow-xl sm:hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2 sm:gap-3">
                      Send Message
                      <Send className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </button>
              </form>

              {/* Contact Info Footer */}
              <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-slate-800/50">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
                  <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                    <div className="p-1.5 sm:p-2 bg-slate-800/50 rounded-lg">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                    </div>
                    <div className="flex-1 sm:flex-initial">
                      <p className="text-xs sm:text-sm text-slate-400">Response Time</p>
                      <p className="text-white font-medium text-sm sm:text-base">Within 24 Hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                    <div className="p-1.5 sm:p-2 bg-slate-800/50 rounded-lg">
                      <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                    </div>
                    <div className="flex-1 sm:flex-initial">
                      <p className="text-xs sm:text-sm text-slate-400">Timezone</p>
                      <p className="text-white font-medium text-sm sm:text-base">IST (UTC+5:30)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Stats - Mobile Optimized */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, margin: "-50px" }}
              className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            >
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-xl sm:text-2xl font-bold text-purple-400">8+</div>
                <div className="text-xs sm:text-sm text-slate-400">Projects</div>
              </div>
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-400">100%</div>
                <div className="text-xs sm:text-sm text-slate-400">Client Satisfaction</div>
              </div>
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-xl sm:text-2xl font-bold text-cyan-400">24h</div>
                <div className="text-xs sm:text-sm text-slate-400">Response Time</div>
              </div>
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-xl sm:text-2xl font-bold text-pink-400">∞</div>
                <div className="text-xs sm:text-sm text-slate-400">Creativity</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Section - Mobile Optimized */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12 sm:mt-16 md:mt-20 text-center"
        >
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-900/20 via-pink-900/20 to-rose-900/20 border border-purple-500/20 p-6 sm:p-8 md:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(168,85,247,0.1),rgba(255,255,255,0))]" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
                Let's Build Something Extraordinary Together
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-purple-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2 sm:px-0">
                Whether it's a startup idea, enterprise project, or creative collaboration - I'm ready to bring your vision to life
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a
                  href="mailto:shaikmunaf@gmail.com"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold text-sm sm:text-base md:text-lg hover:from-purple-500 hover:to-pink-500 hover:shadow-xl sm:hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300"
                >
                  <Mail size={16} sm:size={20} />
                  Start a Conversation
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-transparent border-2 border-purple-500 text-purple-300 rounded-xl font-bold text-sm sm:text-base md:text-lg hover:bg-purple-500/10 transition-all duration-300"
                >
                  View My Work
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}