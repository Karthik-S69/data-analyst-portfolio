
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  Send,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:karthisk469@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email",
      value: "karthisk469@gmail.com",
      link: "mailto:karthisk469@gmail.com",
    },
    {
      icon: Code2,
      title: "GitHub",
      value: "Karthik-S69",
      link: "https://github.com/Karthik-S69",
    },
    {
      icon: BriefcaseBusiness,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/karthik-s-948428404/",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Hosur, Tamil Nadu, India",
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-[#101827]">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#C6A45C] uppercase tracking-[0.3em] text-sm mb-3">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1E8]">
            Contact <span className="text-[#C6A45C]">Me</span>
          </h2>

          <div className="w-20 h-1 bg-[#C6A45C] mx-auto mt-6 rounded-full" />

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-7">
            Have an opportunity, question, or idea?
            Feel free to connect with me.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold text-[#F4F1E8] mb-4">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              I'm open to connecting with professionals,
              exploring opportunities, and discussing
              data analytics and technology.
            </p>

            <div className="space-y-5">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 bg-[#1B2A3D] border border-[#C6A45C]/15 rounded-xl p-5 hover:border-[#C6A45C]/50 transition duration-300"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-lg bg-[#C6A45C]/10 flex items-center justify-center">
                      <Icon size={23} className="text-[#C6A45C]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-gray-400 text-sm">
                        {item.title}
                      </p>

                      {item.link ? (
                        <a
                          href={item.link}
                          target={item.link.startsWith("mailto:") ? undefined : "_blank"}
                          rel="noreferrer"
                          className="text-[#F4F1E8] hover:text-[#C6A45C] transition break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-[#F4F1E8]">
                          {item.value}
                        </p>
                      )}
                    </div>

                    {item.link && (
                      <ArrowUpRight
                        size={18}
                        className="text-[#C6A45C]"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#1B2A3D] border border-[#C6A45C]/20 rounded-xl p-7 md:p-9"
          >
            <h3 className="text-2xl font-semibold text-[#F4F1E8] mb-7">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-[#101827] border border-[#C6A45C]/20 rounded-md px-4 py-3 text-[#F4F1E8] outline-none focus:border-[#C6A45C] transition"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#101827] border border-[#C6A45C]/20 rounded-md px-4 py-3 text-[#F4F1E8] outline-none focus:border-[#C6A45C] transition"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="w-full bg-[#101827] border border-[#C6A45C]/20 rounded-md px-4 py-3 text-[#F4F1E8] outline-none focus:border-[#C6A45C] transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C6A45C] text-[#101827] font-semibold py-3.5 rounded-md flex items-center justify-center gap-2 hover:bg-[#D8B875] transition duration-300"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
