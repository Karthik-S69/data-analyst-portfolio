
import { motion } from "framer-motion";
import {
  Award,
  CalendarDays,
  ExternalLink,
  Download,
} from "lucide-react";

export default function Certifications() {
  const certificates = [
    {
      title: "Power BI for Beginners",
      provider: "Simplilearn",
      date: "26 June 2026",
      type: "Data Visualization",
      image: "/certificates/power-bi-preview.jpg",
      file: "/certificates/power-bi-certificate.pdf",
    },
    {
      title: "Microsoft SQL:01 - The Fundamentals",
      provider: "Infosys Springboard",
      date: "4 November 2025",
      type: "Database Management",
      image: "/certificates/mysql-preview.jpg",
      file: "/certificates/mysql-certificate.pdf",
    },
  ];

  return (
    <section
      id="certifications"
      className="py-24 px-6 bg-[#101827]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-[#C6A45C] uppercase tracking-[0.3em] text-sm mb-3">
            My Achievements
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1E8]">
            My <span className="text-[#C6A45C]">Certifications</span>
          </h2>

          <div className="w-20 h-1 bg-[#C6A45C] mx-auto mt-6 rounded-full" />

          <p className="text-gray-400 mt-6">
            Courses and certifications completed as part of my learning journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-[#1B2A3D] border border-[#C6A45C]/20 rounded-xl overflow-hidden hover:border-[#C6A45C]/60 transition duration-300"
            >

              {/* Certificate preview */}
              <div className="bg-white p-4">
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  className="w-full h-64 object-contain"
                />
              </div>

              {/* Certificate details */}
              <div className="p-7">

                <div className="flex justify-between items-center mb-5">
                  <div className="w-12 h-12 rounded-lg bg-[#C6A45C]/10 flex items-center justify-center">
                    <Award size={26} className="text-[#C6A45C]" />
                  </div>

                  <span className="text-xs text-[#C6A45C] bg-[#C6A45C]/10 px-3 py-2 rounded-full">
                    {certificate.type}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-[#F4F1E8]">
                  {certificate.title}
                </h3>

                <p className="text-[#C6A45C] mt-2 font-medium">
                  {certificate.provider}
                </p>

                <div className="flex items-center gap-2 text-gray-400 text-sm mt-4">
                  <CalendarDays size={16} />
                  {certificate.date}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-4 mt-7 pt-6 border-t border-[#C6A45C]/15">

                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-[#C6A45C] text-[#101827] px-5 py-3 rounded-md font-semibold hover:bg-[#D8B875] transition"
                  >
                    View Certificate
                    <ExternalLink size={17} />
                  </a>

                  <a
                    href={certificate.file}
                    download
                    className="flex items-center gap-2 border border-[#C6A45C]/40 text-[#C6A45C] px-5 py-3 rounded-md hover:bg-[#C6A45C]/10 transition"
                  >
                    <Download size={17} />
                    Download
                  </a>

                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
