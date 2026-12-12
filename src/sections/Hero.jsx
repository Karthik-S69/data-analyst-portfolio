
import { motion } from "framer-motion";
import {
  Code2,
  BriefcaseBusiness,
  Mail,
  Download,
  ArrowDown,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-28 pb-12"
    >
      {/* Background decoration */}
      <div className="absolute top-32 right-0 w-96 h-96 bg-[#C6A45C]/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 border border-[#C6A45C]/30 rounded-full px-4 py-2 mb-7">
            <span className="w-2 h-2 rounded-full bg-[#C6A45C]" />
            <span className="text-[#C6A45C] text-xs tracking-[0.2em] uppercase">
              Welcome to my portfolio
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-[#F4F1E8]">
            Hi, I'm
            <br />
            <span className="text-[#C6A45C]">Karthik S</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-6 font-medium">
            Aspiring Data Analyst
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl leading-8 text-base md:text-lg">
            Passionate about exploring data, discovering meaningful patterns,
            and transforming information into insights that support better
            decision-making.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="bg-[#C6A45C] text-[#101827] px-7 py-3.5 rounded-md font-semibold flex items-center gap-2 hover:bg-[#D8B875] transition duration-300"
            >
              Explore Projects
              <ArrowDown size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-[#C6A45C]/60 text-[#C6A45C] px-7 py-3.5 rounded-md font-semibold flex items-center gap-2 hover:bg-[#C6A45C]/10 transition duration-300"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-6 mt-10">
            <a
              href="https://github.com/Karthik-S69"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2
                className="text-gray-400 hover:text-[#C6A45C] transition"
                size={23}
              />
            </a>

            <a
              href="https://www.linkedin.com/in/karthik-s-948428404/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness
                className="text-gray-400 hover:text-[#C6A45C] transition"
                size={23}
              />
            </a>

            <a
              href="mailto:karthisk469@gmail.com"
              aria-label="Email"
            >
              <Mail
                className="text-gray-400 hover:text-[#C6A45C] transition"
                size={23}
              />
            </a>
          </div>
        </motion.div>

        {/* Right visual - Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center items-center mt-12 lg:mt-0"
        >
          <div className="relative">

            {/* Decorative circle */}
            <div className="absolute -inset-5 rounded-full border border-[#C6A45C]/30" />

            {/* Profile photo */}
            <img
              src="/images/profile.webp"
              alt="Karthik S - Aspiring Data Analyst"
              className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-[#C6A45C] shadow-2xl"
            />

            {/* Gold decoration */}
            <div className="absolute top-5 right-5 w-4 h-4 rounded-full bg-[#C6A45C] shadow-[0_0_20px_#C6A45C]" />

          </div>
        </motion.div>

      </div>
    </section>
  );
}
