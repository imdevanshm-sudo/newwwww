import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      title: 'Brand Identity',
      description: 'We craft comprehensive brand identities that tell your story, resonate with your audience, and stand out in the market. From logo design to brand guidelines, we ensure consistency across all touchpoints.',
      features: ['Logo Design', 'Visual Identity Systems', 'Brand Guidelines', 'Typography & Color Palettes', 'Brand Strategy'],
      image: 'https://picsum.photos/seed/service1/800/600'
    },
    {
      title: 'Digital Design',
      description: 'Our digital design process focuses on creating intuitive, engaging, and user-centric interfaces. We blend aesthetics with functionality to deliver seamless experiences across web and mobile platforms.',
      features: ['User Interface (UI) Design', 'User Experience (UX) Design', 'Wireframing & Prototyping', 'Interaction Design', 'Design Systems'],
      image: 'https://picsum.photos/seed/service2/800/600'
    },
    {
      title: 'Web Development',
      description: 'We build robust, scalable, and performant digital products using modern technologies. Our development team ensures that your website or application is fast, secure, and accessible to all users.',
      features: ['Front-end Development', 'Back-end Development', 'E-commerce Solutions', 'Content Management Systems (CMS)', 'Performance Optimization'],
      image: 'https://picsum.photos/seed/service3/800/600'
    }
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
            What We <span className="text-primary italic font-serif">Do</span>
          </h1>
          <p className="text-xl text-text-muted font-body leading-relaxed">
            We offer a comprehensive suite of services to help your brand stand out in the digital landscape, from initial strategy to final execution.
          </p>
        </motion.div>

        <div className="space-y-32">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative overflow-hidden rounded-3xl aspect-[4/3] bg-surface-light group">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </div>
              
              <div className="w-full md:w-1/2">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-display font-medium text-xl mb-6">
                  0{index + 1}
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-text-main mb-6">
                  {service.title}
                </h2>
                <p className="text-lg text-text-muted leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="space-y-4">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-text-main font-medium">
                      <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-32 bg-text-main text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-8">
            Ready to start your next project?
          </h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Whether you need a complete brand overhaul or a new digital product, we're here to help you achieve your goals.
          </p>
          <Link 
            to="/contact" 
            className="inline-block px-10 py-5 rounded-full bg-primary text-white font-medium hover:bg-white hover:text-text-main transition-colors text-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
