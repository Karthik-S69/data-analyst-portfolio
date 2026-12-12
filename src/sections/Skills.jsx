
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  FileSpreadsheet,
  BarChart3,
  Brain,
  ChartNoAxesCombined,
} from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming",
      skills: ["Python"],
    },
    {
      icon: Database,
      title: "Database",
      skills: ["SQL"],
    },
    {
      icon: FileSpreadsheet,
      title: "Spreadsheet",
      skills: ["Microsoft Excel"],
    },
    {
      icon: BarChart3,
      title: "Data Visualization",
      skills: ["Power BI"],
    },
    {
      icon: Brain,
      title: "Data Analysis Libraries",
      skills: ["Pandas", "NumPy"],
    },
    {
      icon: ChartNoAxesCombined,
      title: "Data Visualization Libraries",
      skills: ["Matplotlib", "Seaborn"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-[#101827]">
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
            My Technical Knowledge
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1E8]">
            My <span className="text-[#C6A45C]">Skills</span>
          </h2>

          <div className="w-20 h-1 bg-[#C6A45C] mx-auto mt-6 rounded-full" />

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-7">
            Technologies and tools I am learning and exploring
            as I develop my data analytics skills.
          </p>
        </motion.div>

        {/* Skill cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="bg-[#1B2A3D] border border-[#C6A45C]/15 rounded-xl p-7 hover:border-[#C6A45C]/50 hover:-translate-y-1 transition duration-300"
              >
                <div className="w-14 h-14 rounded-lg bg-[#C6A45C]/10 flex items-center justify-center mb-6">
                  <Icon size={28} className="text-[#C6A45C]" />
                </div>

                <h3 className="text-xl font-semibold text-[#F4F1E8] mb-5">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-md bg-[#101827] border border-[#C6A45C]/20 text-gray-300 text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
