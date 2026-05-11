"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Portfolio() {
  const projects = [
    {
      title: "Corporate Excellence",
      category: "Corporate Website",
      description: "Premium website for a multi-national consulting firm.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    },
    {
      title: "Modern E-Commerce",
      category: "Online Store",
      description: "High-converting online store with seamless checkout.",
      image: "https://files.useyapi.com/753219b4-a840-4015-8714-f2dae8091833-image.png",
    },
    {
      title: "Tech Startup Landing",
      category: "Landing Page",
      description: "Modern landing page for a cutting-edge SaaS product.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
    },
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest text-xs uppercase">PORTFOLIO</span>
          <h2 className="font-space font-bold text-4xl md:text-6xl mt-4 mb-6">Contoh Hasil Kerja Kami.</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Setiap design kami fokuskan untuk menaikkan sales dan trust pelanggan anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2.5rem] aspect-[4/5] cursor-pointer"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-primary font-bold text-xs uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  {project.category}
                </span>
                <h3 className="font-space font-bold text-2xl mb-2 text-white">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
