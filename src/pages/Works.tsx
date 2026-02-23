import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Works() {
  const projects = [
    { id: 1, title: 'E-commerce Redesign', category: 'Web Design, UX/UI', year: '2023', image: 'https://picsum.photos/seed/work1/800/600' },
    { id: 2, title: 'Brand Identity for Tech Startup', category: 'Branding, Logo', year: '2023', image: 'https://picsum.photos/seed/work2/800/600' },
    { id: 3, title: 'Mobile App Development', category: 'App Design, Development', year: '2022', image: 'https://picsum.photos/seed/work3/800/600' },
    { id: 4, title: 'Corporate Website', category: 'Web Design, CMS', year: '2022', image: 'https://picsum.photos/seed/work4/800/600' },
    { id: 5, title: 'Marketing Campaign Assets', category: 'Graphic Design', year: '2021', image: 'https://picsum.photos/seed/work5/800/600' },
    { id: 6, title: 'SaaS Dashboard UI', category: 'UX/UI, Product Design', year: '2021', image: 'https://picsum.photos/seed/work6/800/600' },
  ];

  return (
    <div className="w-full bg-background-light min-h-screen">
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <h1 className="text-5xl md:text-7xl font-display font-medium tracking-tight text-text-main mb-6">
            Our <span className="text-primary italic font-serif">Selected</span> Works
          </h1>
          <p className="text-xl text-text-muted font-body leading-relaxed">
            Explore a curated selection of our recent projects, showcasing our expertise in branding, digital design, and development.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['All', 'Branding', 'Web Design', 'Development', 'Product Design'].map((filter, index) => (
            <button 
              key={filter}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${index === 0 ? 'bg-text-main text-white' : 'bg-surface-light text-text-muted hover:bg-black/5 hover:text-text-main'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3] bg-surface-light">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white text-text-main px-6 py-3 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Project
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start flex-grow">
                <div>
                  <h3 className="text-2xl font-display font-medium text-text-main mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-text-muted">{project.category}</p>
                </div>
                <span className="text-sm font-medium text-text-muted bg-surface-light px-3 py-1 rounded-full">{project.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-white text-center border-t border-black/5">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-display font-medium tracking-tight text-text-main mb-6">
            Have a project in mind?
          </h2>
          <p className="text-lg text-text-muted mb-10">
            We're always looking for new challenges and exciting collaborations.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-text-main text-white font-medium hover:bg-primary transition-colors"
          >
            Let's Talk
          </Link>
        </div>
      </section>
    </div>
  );
}
