import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-center">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-primary rounded-full mb-12 mx-auto" />

          {/* Timeline */}
          <div className="relative border-l-2 border-border pl-8 space-y-10">
            {[
              {
                degree: "Bachelor of Technology in Computer Science",
                school: "Your University Name",
                year: "2021 – 2025",
                desc: "Relevant coursework: Data Structures, Algorithms, Database Management, Operating Systems, Web Development.",
              },
              {
                degree: "Higher Secondary (XII)",
                school: "Your School Name",
                year: "2019 – 2021",
                desc: "Science stream with Mathematics. Focused on Physics, Chemistry and Computer Science.",
              },
            ].map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-[2.55rem] top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                  <GraduationCap size={10} className="text-primary" />
                </div>

                <div className="glass rounded-xl p-6 shadow-card">
                  <span className="text-xs font-mono text-primary mb-1 block">
                    {edu.year}
                  </span>
                  <h3 className="text-lg font-bold mb-1">{edu.degree}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{edu.school}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {edu.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
