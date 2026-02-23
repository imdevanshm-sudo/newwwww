import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

export default function Home() {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], ['0%', '50%']);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background-light">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: backgroundY }}
        >
          <img 
            src="https://picsum.photos/seed/hero/1920/1080?blur=2" 
            alt="Hero Background" 
            className="w-full h-[120%] object-cover opacity-20 -mt-[10%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background-light/50 to-background-light"></div>
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 tracking-wide uppercase">
              Digital Design Studio
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tight text-text-main leading-[1.1] mb-8 max-w-5xl mx-auto">
              Crafting digital <br className="hidden md:block" />
              <span className="text-primary italic font-serif">experiences</span> that matter.
            </h1>
            <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-12 font-body leading-relaxed">
              We are a creative studio specializing in branding, web design, and digital products that help businesses grow and connect with their audience.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/works" 
                className="px-10 py-5 rounded-full bg-primary text-white font-bold tracking-wide hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto text-center text-lg"
              >
                View Our Work
              </Link>
              <Link 
                to="/contact" 
                className="px-10 py-5 rounded-full bg-white text-text-main font-bold tracking-wide hover:bg-surface-light hover:shadow-md transition-all duration-300 w-full sm:w-auto text-center text-lg border border-black/5"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-text-main mb-4">
                Selected Works
              </h2>
              <p className="text-text-muted text-lg max-w-md">
                A glimpse into our recent projects and the impact we've created for our clients.
              </p>
            </div>
            <Link to="/works" className="group flex items-center gap-2 text-primary font-medium hover:text-text-main transition-colors">
              View all projects
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {[1, 2, 3, 4].map((item) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: item * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3] bg-surface-light">
                  <img 
                    src={`https://picsum.photos/seed/work${item}/800/600`} 
                    alt={`Project ${item}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white text-text-main px-6 py-3 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Case Study
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-display font-medium text-text-main mb-2">Project Name {item}</h3>
                    <p className="text-text-muted">Branding, Web Design</p>
                  </div>
                  <span className="text-sm font-medium text-text-muted">2023</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-32 bg-background-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-text-main mb-6">
              Our Expertise
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              We offer a comprehensive suite of services to help your brand stand out in the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Brand Identity', desc: 'Crafting unique visual identities that resonate with your target audience and tell your story.' },
              { title: 'Digital Design', desc: 'Creating intuitive and engaging user interfaces for web and mobile applications.' },
              { title: 'Development', desc: 'Building robust, scalable, and performant digital products using modern technologies.' }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-black/5 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-8 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="text-xl font-display font-medium">0{index + 1}</span>
                </div>
                <h3 className="text-2xl font-display font-medium text-text-main mb-4 group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                <p className="text-text-muted leading-relaxed mb-8">{service.desc}</p>
                <Link to="/services" className="text-primary font-medium hover:text-text-main transition-colors inline-flex items-center gap-2">
                  Learn more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-text-main text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tight mb-8">
            Let's create something <span className="text-primary italic font-serif">extraordinary</span> together.
          </h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Ready to take your brand to the next level? We'd love to hear about your project.
          </p>
          <Link 
            to="/contact" 
            className="inline-block px-10 py-5 rounded-full bg-primary text-white font-medium hover:bg-white hover:text-text-main transition-colors text-lg"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
}
