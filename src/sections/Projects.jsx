
import { motion } from "framer-motion";
import {
  FolderKanban,
  BarChart3,
  Database,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";

export default function Projects() {
  const projectIdeas = [
    {
      icon: BarChart3,
      title: "Data Visualization Dashboard",
      category: "Power BI",
      description:
        "An upcoming project focused on presenting data through interactive dashboards and visual reports.",
    },
    {
      icon: Database,
      title: "SQL Data Analysis",
      category: "SQL",
      description:
        "An upcoming project exploring datasets using SQL queries to identify useful patterns and insights.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Exploratory Data Analysis",
      category: "Python",
      description:
        "An upcoming project involving data cleaning, exploration, and visualization using Python libraries.",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-[#131F30]">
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
            My Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1E8]">
            My <span className="text-[#C6A45C]">Projects</span>
          </h2>

          <div className="w-20 h-1 bg-[#C6A45C] mx-auto mt-6 rounded-full" />

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-7">
            A collection of data analytics projects that I am
            preparing to showcase my technical knowledge and
            problem-solving skills.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectIdeas.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-[#1B2A3D] border border-[#C6A45C]/15 rounded-xl p-7 hover:border-[#C6A45C]/50 transition duration-300"
              >
                <div className="flex items-center justify-between mb-7">
                  <div className="w-14 h-14 rounded-lg bg-[#C6A45C]/10 flex items-center justify-center">
                    <Icon size={28} className="text-[#C6A45C]" />
                  </div>

                  <span className="text-xs text-[#C6A45C] bg-[#C6A45C]/10 px-3 py-2 rounded-full">
                    Coming Soon
                  </span>
                </div>

                <p className="text-gray-400 text-sm mb-2">
                  {project.category}
                </p>

                <h3 className="text-xl font-semibold text-[#F4F1E8] mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  {project.description}
                </p>

                <div className="flex items-center gap-2 text-[#C6A45C] text-sm mt-7">
                  <FolderKanban size={17} />
                  Project in preparation
                  <ArrowUpRight size={16} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-14"
        >
          <p className="text-gray-400">
            More projects and practical work will be added as I continue learning.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
