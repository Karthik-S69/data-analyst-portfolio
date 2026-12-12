
import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, MapPin } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      college: "Adhiyamaan College of Engineering",
      location: "Hosur, Tamil Nadu",
      period: "Currently Pursuing",
      description:
        "Pursuing postgraduate studies in computer applications, developing knowledge in programming, databases, and technology.",
      status: "Ongoing",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      college: "MGR College",
      location: "Hosur, Tamil Nadu",
      period: "2022 – 2025",
      description:
        "Completed undergraduate studies in computer applications, building a foundation in programming and computer science.",
      status: "Completed",
    },
  ];

  return (
    <section id="education" className="py-24 px-6 bg-[#131F30]">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#C6A45C] uppercase tracking-[0.3em] text-sm mb-3">
            My Academic Background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1E8]">
            My <span className="text-[#C6A45C]">Education</span>
          </h2>

          <div className="w-20 h-1 bg-[#C6A45C] mx-auto mt-6 rounded-full" />

          <p className="text-gray-400 mt-6">
            My academic journey and educational qualifications.
          </p>
        </motion.div>

        {/* Education timeline */}
        <div className="relative">

          {/* Timeline line */}
          <div className="absolute left-5 md:left-7 top-4 bottom-4 w-px bg-[#C6A45C]/30" />

          <div className="space-y-10">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline icon */}
                <div className="absolute left-0 top-5 w-10 h-10 md:w-14 md:h-14 rounded-full bg-[#1B2A3D] border border-[#C6A45C]/50 flex items-center justify-center">
                  <GraduationCap
                    size={25}
                    className="text-[#C6A45C]"
                  />
                </div>

                {/* Education card */}
                <div className="bg-[#1B2A3D] border border-[#C6A45C]/15 rounded-xl p-6 md:p-8 hover:border-[#C6A45C]/50 transition duration-300">

                  <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
                    <span className="text-xs uppercase tracking-wider text-[#C6A45C] bg-[#C6A45C]/10 px-3 py-2 rounded-full">
                      {item.status}
                    </span>

                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <CalendarDays size={16} className="text-[#C6A45C]" />
                      {item.period}
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold text-[#F4F1E8]">
                    {item.degree}
                  </h3>

                  <h4 className="text-[#C6A45C] mt-3 font-medium">
                    {item.college}
                  </h4>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mt-3">
                    <MapPin size={16} />
                    {item.location}
                  </div>

                  <p className="text-gray-400 leading-7 mt-5">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
