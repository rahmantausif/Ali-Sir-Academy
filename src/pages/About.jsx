import { siteContent } from '../data/content';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page">
      <section className="section bg-primary header-simple">
        <div className="container text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 serif"
          >
            Meet Ali Sir
          </motion.h1>
          <p className="subtitle uppercase text-gold">{siteContent.about.credentials}</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid-about">
          <motion.div 
            className="author-image"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="img-frame">
              <img src={siteContent.about.image} alt={siteContent.about.name} className="shadow main-img" />
              <div className="frame-accent"></div>
            </div>
            
            <div className="academic-milestones mt-4">
              <div className="milestone">
                <GraduationCap className="text-gold" />
                <div>
                  <p className="m-0 font-bold">MSc Chemistry</p>
                  <p className="m-0 text-small">RMLAU University</p>
                </div>
              </div>
              <div className="milestone">
                <Heart className="text-gold" />
                <div>
                  <p className="m-0 font-bold">Philanthropist</p>
                  <p className="m-0 text-small">Founder of Servants of Imam Hussain A.S</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="author-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="mb-4">{siteContent.about.name}</h2>
            <div className="bio-text">
              {siteContent.about.bioFull.split('\n\n').map((para, i) => (
                <div key={i} className="mb-4">
                  {para.includes('- ') ? (
                    <ul className="academic-list">
                      {para.split('\n').map((line, j) => (
                        line.trim().startsWith('- ') ? <li key={j}>{line.replace('- ', '')}</li> : <p key={j} className="mb-2 font-bold">{line}</p>
                      ))}
                    </ul>
                  ) : (
                    <p>{para}</p>
                  )}
                </div>
              ))}
            </div>
            
            <div className="achievement-card mt-5">
              <h4 className="serif mb-3 text-gold">Founder of</h4>
              <p className="large-text font-bold text-primary">Servants of Imam Hussain A.S Organisation</p>
              <p className="text-secondary">Dedicated to social service and community welfare initiatives.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .header-simple { padding-top: 180px; padding-bottom: 80px; }
        .grid-about { display: grid; grid-template-columns: 1fr 1.5fr; gap: 80px; align-items: flex-start; }
        
        .img-frame { position: relative; }
        .main-img { width: 100%; border-radius: 12px; position: relative; z-index: 2; }
        .frame-accent { position: absolute; top: 20px; left: -20px; width: 100%; height: 100%; border: 2px solid var(--accent-gold); border-radius: 12px; z-index: 1; }
        
        .academic-milestones { background: var(--bg-primary); padding: 30px; border-radius: 12px; border: 1px solid var(--border-color); }
        .milestone { display: flex; align-items: center; gap: 15px; margin-bottom: 20px; }
        .milestone:last-child { margin-bottom: 0; }
        
        .bio-text { color: var(--text-secondary); line-height: 1.8; font-size: 1.1rem; }
        .academic-list { list-style: none; padding-left: 0; }
        .academic-list li { margin-bottom: 10px; padding-left: 25px; position: relative; }
        .academic-list li:before { content: '✓'; position: absolute; left: 0; color: var(--accent-gold); font-weight: bold; }
        
        .achievement-card { padding: 30px; border-radius: 12px; background: linear-gradient(135deg, #FAF9F6 0%, #F0EDE6 100%); border: 1px solid var(--accent-gold); }
        
        .text-gold { color: var(--accent-gold); }
        .text-primary { color: var(--text-primary); }
        .font-bold { font-weight: 700; }
        .text-small { font-size: 13px; }
        .m-0 { margin: 0; }
        .mt-5 { margin-top: 48px; }
        
        @media (max-width: 768px) {
          .grid-about { grid-template-columns: 1fr; gap: 40px; }
          .header-simple { padding-top: 120px; }
          .frame-accent { display: none; }
        }
      `}</style>
    </div>
  );
};

export default About;
