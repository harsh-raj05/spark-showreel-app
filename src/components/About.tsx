import { motion } from "framer-motion";
import { Code2, Terminal, Cpu } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-primary rounded-full mb-8" />

          <div className="grid md:grid-cols-3 gap-8">
            {/* Text */}
            <div className="md:col-span-2">
              <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                I'm a passionate Computer Science student with a deep interest in
                programming, web development, and data structures & algorithms. I
                love turning complex problems into elegant, efficient solutions and
                building applications that make a difference.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open-source projects, or solving competitive
                programming challenges. I believe in continuous learning and
                writing clean, maintainable code.
              </p>
            </div>

            {/* Quick stats */}
            <div className="flex flex-col gap-4">
              {[
                { icon: Code2, label: "Languages", value: "5+" },
                { icon: Terminal, label: "Projects", value: "10+" },
                { icon: Cpu, label: "DSA Problems", value: "200+" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="glass rounded-lg p-4 flex items-center gap-4 shadow-card"
                >
                  <div className="p-2 rounded-md bg-primary/10">
                    <Icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{value}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
