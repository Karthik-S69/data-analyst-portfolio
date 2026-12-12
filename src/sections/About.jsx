
import { motion } from "framer-motion";
import { GraduationCap, Database, Target } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description: "Currently pursuing MCA",
    },
    {
      icon: Database,
      title: "Area of Interest",
      description: "Data Analysis and Data Visualization",
    },
    {
      icon: Target,
      title: "Career Goal",
      description: "Turning data into meaningful insights",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#131F30]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#C6A45C] uppercase tracking-[0.3em] text-sm mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1E8]">
            About <span className="text-[#C6A45C]">Me</span>
          </h2>

          <div className="w-20 h-1 bg-[#C6A45C] mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* About content */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-[#F4F1E8] mb-6">
              Exploring Data, Discovering Insights
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm Karthik S, an MCA student with an interest in
              data analytics and technology. I enjoy exploring
              datasets, understanding patterns, and learning
              how data can help solve real-world problems.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              I'm developing my skills in data analysis,
              data visualization, and working with tools
              that help transform raw information into
              meaningful insights.
            </p>

            <p className="text-gray-400 leading-8">
              My goal is to grow as a Data Analyst by
              continuously learning, practicing with
              real-world datasets, and building meaningful
              analytical projects.
            </p>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid gap-5"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-5 p-6 rounded-xl bg-[#1B2A3D] border border-[#C6A45C]/15 hover:border-[#C6A45C]/50 transition duration-300"
                >
                  <div className="w-14 h-14 shrink-0 rounded-lg bg-[#C6A45C]/10 flex items-center justify-center">
                    <Icon
                      size={27}
                      className="text-[#C6A45C]"
                    />
                  </div>

                  <div>
                    <h4 className="text-[#F4F1E8] font-semibold text-lg">
                      {item.title}
                    </h4>

                    <p className="text-gray-400 text-sm mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
