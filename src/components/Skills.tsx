import { motion } from "framer-motion";

const skills = [
  { name: "C++", icon: "⚡" },
  { name: "Java", icon: "☕" },
  { name: "DSA", icon: "🧩" },
  { name: "HTML", icon: "🌐" },
  { name: "CSS", icon: "🎨" },
  { name: "JavaScript", icon: "✨" },
  { name: "React", icon: "⚛️" },
  { name: "Git / GitHub", icon: "🔀" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-center">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-primary rounded-full mb-12 mx-auto" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                whileHover={{ y: -4 }}
                className="glass rounded-xl p-6 text-center shadow-card hover:shadow-glow hover:border-primary/30 transition-all duration-300 cursor-default"
              >
                <span className="text-3xl mb-3 block">{skill.icon}</span>
                <p className="font-medium text-sm">{skill.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
