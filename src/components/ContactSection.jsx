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
    <section className="relative min-h-screen py-20 px-4 md:px-8 bg-gradient-to-b from-slate-950 via-purple-950/30 to-black overflow-hidden" id="contact">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-300 tracking-wide">LET'S CONNECT</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h1>
          
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Ready to bring your ideas to life? Let's collaborate on something amazing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Contact Card 1 */}
            <div className="group relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500">
              <div className="absolute -top-3 -left-3 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
              
              <div className="pt-8">
                <h3 className="text-xl font-bold text-white mb-4">Email Me</h3>
                <a 
                  href="mailto:johndoe@example.com" 
                  className="text-purple-300 hover:text-purple-200 text-lg font-medium transition-colors"
                >
                  johndoe@example.com
                </a>
                <p className="text-slate-400 text-sm mt-3">
                  Typically respond within 24 hours
                </p>
              </div>
            </div>

            {/* Contact Card 2 */}
            <div className="group relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-500">
              <div className="absolute -top-3 -left-3 w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                <Phone className="w-8 h-8 text-white" />
              </div>
              
              <div className="pt-8">
                <h3 className="text-xl font-bold text-white mb-4">Call Me</h3>
                <a 
                  href="tel:+919876543210" 
                  className="text-blue-300 hover:text-blue-200 text-lg font-medium transition-colors"
                >
                  +91 98765 43210
                </a>
                <p className="text-slate-400 text-sm mt-3">
                  Available Mon-Fri, 9AM-6PM IST
                </p>
              </div>
            </div>

            {/* Contact Card 3 */}
            <div className="group relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500">
              <div className="absolute -top-3 -left-3 w-16 h-16 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              
              <div className="pt-8">
                <h3 className="text-xl font-bold text-white mb-4">Location</h3>
                <p className="text-cyan-300 text-lg font-medium">
                  Nellore, Andhra Pradesh
                </p>
                <p className="text-slate-400 text-sm mt-3">
                  Open to remote and on-site opportunities
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                <a 
                  href="https://github.com/davood" 
                  className="flex-1 flex flex-col items-center p-4 bg-slate-800/30 border border-slate-700 rounded-xl hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 group"
                >
                  <Github className="w-6 h-6 text-slate-300 group-hover:text-white mb-2" />
                  <span className="text-sm text-slate-400 group-hover:text-white">GitHub</span>
                </a>
                <a 
                  href="https://linkedin.com/in/davood" 
                  className="flex-1 flex flex-col items-center p-4 bg-slate-800/30 border border-slate-700 rounded-xl hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 group"
                >
                  <Linkedin className="w-6 h-6 text-slate-300 group-hover:text-white mb-2" />
                  <span className="text-sm text-slate-400 group-hover:text-white">LinkedIn</span>
                </a>
                <a 
                  href="https://twitter.com/davood" 
                  className="flex-1 flex flex-col items-center p-4 bg-slate-800/30 border border-slate-700 rounded-xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 group"
                >
                  <Twitter className="w-6 h-6 text-slate-300 group-hover:text-white mb-2" />
                  <span className="text-sm text-slate-400 group-hover:text-white">Twitter</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="relative bg-gradient-to-br from-slate-900/80 to-black/80 backdrop-blur-sm border border-slate-800/50 rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Success Message */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-green-900/20 backdrop-blur-sm flex flex-col items-center justify-center z-20"
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-emerald-300">I'll get back to you soon</p>
                </motion.div>
              )}

              <h2 className="text-3xl font-bold text-white mb-8">Send a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-white placeholder-slate-500 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold text-lg hover:from-purple-500 hover:to-pink-500 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-3">
                      Send Message
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </button>
              </form>

              {/* Contact Info Footer */}
              <div className="mt-8 pt-8 border-t border-slate-800/50">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-800/50 rounded-lg">
                      <Calendar className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Response Time</p>
                      <p className="text-white font-medium">Within 24 Hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-800/50 rounded-lg">
                      <Globe className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Timezone</p>
                      <p className="text-white font-medium">IST (UTC+5:30)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-purple-400">50+</div>
                <div className="text-sm text-slate-400">Projects</div>
              </div>
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-blue-400">100%</div>
                <div className="text-sm text-slate-400">Client Satisfaction</div>
              </div>
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-cyan-400">24h</div>
                <div className="text-sm text-slate-400">Response Time</div>
              </div>
              <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-4 text-center">
                <div className="text-2xl font-bold text-pink-400">∞</div>
                <div className="text-sm text-slate-400">Creativity</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900/20 via-pink-900/20 to-rose-900/20 border border-purple-500/20 p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(168,85,247,0.1),rgba(255,255,255,0))]" />
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Let's Build Something Extraordinary Together
              </h3>
              <p className="text-xl text-purple-300 mb-8 max-w-2xl mx-auto">
                Whether it's a startup idea, enterprise project, or creative collaboration - I'm ready to bring your vision to life
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:davood@example.com"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold text-lg hover:from-purple-500 hover:to-pink-500 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300"
                >
                  <Mail size={20} />
                  Start a Conversation
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-purple-500 text-purple-300 rounded-xl font-bold text-lg hover:bg-purple-500/10 transition-all duration-300"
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