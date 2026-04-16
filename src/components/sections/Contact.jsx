import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail } from 'react-icons/hi';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import SectionHeading from '@/components/ui/SectionHeading';
import MagneticButton from '@/components/ui/MagneticButton';
import { fadeInUp, staggerContainer } from '@/utils/animations';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const mailtoLink = `mailto:sarahwati2004@gmail.com?subject=${encodeURIComponent(
      subject || `Portfolio Contact from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;
    window.open(mailtoLink, '_blank');
  };

  const socials = [
    { icon: FaGithub, href: 'https://github.com/sarahwati', label: 'GitHub' },
    { icon: FaLinkedinIn, href: 'https://linkedin.com/in/sarahwati', label: 'LinkedIn' },
    { icon: FaInstagram, href: 'https://instagram.com/sarahwati', label: 'Instagram' },
    { icon: HiOutlineMail, href: 'mailto:sarahwati2004@gmail.com', label: 'Email' },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          label="Contact"
          title="Let's Work Together"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="glass-strong rounded-2xl p-8 md:p-12"
        >
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp}>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-white/50 mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                  placeholder="Your name"
                />
              </motion.div>

              <motion.div variants={fadeInUp}>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-white/50 mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                  placeholder="your@email.com"
                />
              </motion.div>
            </div>

            <motion.div variants={fadeInUp}>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-white/50 mb-2"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                placeholder="What's this about?"
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-white/50 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200 resize-none"
                placeholder="Tell me about your project..."
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <MagneticButton className="inline-block">
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-accent hover:bg-accent-dark text-white font-medium rounded-xl transition-all duration-300 shadow-lg shadow-accent/25 hover:shadow-accent/40"
                >
                  Send Message
                </button>
              </MagneticButton>
            </motion.div>
          </form>

          {/* Social links */}
          <div className="mt-10 pt-8 border-t border-white/5">
            <p className="text-sm text-white/30 text-center mb-6">
              Or find me on social media
            </p>
            <div className="flex items-center justify-center gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-3 glass rounded-xl text-white/40 hover:text-accent hover:border-accent/30 transition-all duration-200"
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
