import { siteContent } from '../data/content';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Quote, CheckCircle, Target, Users, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {siteContent.hero.launchDate && (
              <span className="serif italic mb-1 text-gold">{siteContent.hero.launchDate}</span>
            )}
            <h1 className="mb-2">{siteContent.brand.name}</h1>
            <p className="subtitle mb-4">{siteContent.hero.subtitle}</p>
            <div className="hero-ctas">
              <a href="#book-details" className="btn btn-primary">{siteContent.hero.ctaPrimary}</a>
              <Link to="/about" className="link-secondary">{siteContent.hero.ctaSecondary}</Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="academy-badge">
              <img src={siteContent.book.coverImage} alt="Book Cover" className="hero-img shadow" />
              <div className="floating-card">
                <Award className="text-gold" />
                <span>MSc Chemistry</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Book Details Section */}
      <section id="book-details" className="section bg-white">
        <div className="container">
          <div className="grid-2 align-start">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="uppercase mb-2 text-gold">The Ultimate Study Guide</h4>
              <h2 className="mb-4 serif">{siteContent.book.title}</h2>
              <div className="description-text mb-4">
                {siteContent.book.description}
              </div>
              
              <div className="features-grid">
                {siteContent.book.features.map((feature, i) => (
                  <div key={i} className="feature-pill">
                    <CheckCircle size={18} className="text-sage" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div 
              className="book-specs"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
               <div className="spec-card">
                  <h3 className="serif mb-3">Key Highlights</h3>
                  <div className="spec-item">
                    <Target size={20} className="text-gold" />
                    <span><strong>Syllabus:</strong> {siteContent.book.details.target}</span>
                  </div>
                  <div className="spec-item">
                    <BookOpen size={20} className="text-gold" />
                    <span><strong>Language:</strong> {siteContent.book.details.language}</span>
                  </div>
                  <div className="spec-item">
                    <Zap size={20} className="text-gold" />
                    <span><strong>Focus:</strong> Board Exam Success</span>
                  </div>
                  <div className="cta-box mt-4">
                    <Link to="/contact" className="btn btn-primary w-full text-center">Inquire to Buy</Link>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery / Sneak Peek Section */}
      <section className="section bg-primary">
        <div className="container">
          <div className="text-center mb-5">
             <h2 className="serif">Inside the Book</h2>
             <p className="text-secondary">Take a look at how we simplify complex science concepts.</p>
          </div>
          
          <div className="gallery-grid">
            {siteContent.book.galleryPlaceholder.map((img) => (
              <div key={img.id} className="gallery-item">
                <div className="img-wrapper">
                  <img src={img.url} alt={img.label} className="shadow" />
                  <div className="img-overlay">
                    <span>{img.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Ali Sir Highlight */}
      <section className="section bg-white">
        <div className="container grid-2">
          <div className="quote-box">
             <Quote size={40} className="text-gold mb-3" />
             <p className="serif italic large-text">
               "The books can't replace a teacher, but I'm sure my book will feel you the presence of a teacher."
             </p>
             <cite className="mt-3">— Arbaz Akhtar (Ali Sir)</cite>
             <Link to="/about" className="link-arrow mt-3 block">Full Biography →</Link>
          </div>
          <div className="intro-content">
            <h4 className="uppercase mb-2 text-gold">Founder of</h4>
            <h2 className="mb-3 serif">{siteContent.about.organization}</h2>
            <p className="mb-4">
              {siteContent.about.bioShort}
            </p>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          padding-top: 150px;
          min-height: 80vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #faf9f6 0%, #f0ede6 100%);
        }
        
        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 60px;
          align-items: center;
        }
        
        .hero h1 {
          font-size: 4rem;
          line-height: 1.1;
        }
        
        .hero-ctas { display: flex; align-items: center; gap: 30px; }
        .link-secondary { font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-secondary); position: relative; padding-bottom: 4px; }
        .link-secondary:after { content: ''; position: absolute; width: 0; height: 1px; bottom: 0; left: 0; background: var(--accent-gold); transition: var(--transition-smooth); }
        .link-secondary:hover:after { width: 100%; }

        .academy-badge { position: relative; }
        .hero-img { width: 100%; border-radius: 4px 12px 12px 4px; box-shadow: 20px 30px 60px rgba(0,0,0,0.15); }
        
        .floating-card {
          position: absolute;
          bottom: 30px;
          left: -30px;
          background: var(--white);
          padding: 15px 25px;
          border-radius: 12px;
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          gap: 15px;
          font-weight: 600;
        }
        
        .section { padding: var(--section-padding); }
        .bg-white { background: var(--white); }
        .bg-primary { background: var(--bg-primary); }
        
        .align-start { align-items: flex-start; }
        .grid-2 { display: grid; grid-template-columns: 1.3fr 1fr; gap: 80px; }
        @media (max-width: 992px) { .grid-2 { grid-template-columns: 1fr; gap: 40px; } }

        .description-text { font-size: 1.15rem; color: var(--text-secondary); line-height: 1.8; }
        .features-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
        .feature-pill { display: flex; align-items: center; gap: 12px; background: var(--bg-primary); padding: 12px 20px; border-radius: 30px; font-size: 14px; color: var(--text-secondary); }
        
        .spec-card { background: var(--bg-primary); padding: 40px; border-radius: 16px; border: 1px solid var(--border-color); }
        .spec-item { display: flex; align-items: center; gap: 15px; margin-bottom: 20px; font-weight: 500; }
        
        .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
        .img-wrapper { position: relative; overflow: hidden; border-radius: 12px; }
        .img-wrapper img { width: 100%; height: 300px; object-fit: cover; }
        .img-overlay { position: absolute; bottom: 0; left: 0; width: 100%; padding: 15px; background: rgba(0,0,0,0.6); color: white; font-size: 12px; opacity: 0; transition: 0.3s; }
        .img-wrapper:hover .img-overlay { opacity: 1; }

        .quote-box { background: var(--white); padding: 40px; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.05); border-left: 5px solid var(--accent-gold); }
        .large-text { font-size: 1.25rem; color: var(--text-secondary); line-height: 1.6; }
        .link-arrow { font-weight: 600; color: var(--accent-sage); font-size: 14px; text-transform: uppercase; }
        .block { display: block; }
        
        .text-gold { color: var(--accent-gold); }
        .text-sage { color: var(--accent-sage); }
        .uppercase { text-transform: uppercase; letter-spacing: 0.1em; font-size: 13px; }
        .w-full { width: 100%; }

        @media (max-width: 768px) {
          .hero { padding-top: 120px; text-align: center; }
          .hero-grid { grid-template-columns: 1fr; gap: 40px; }
          .hero h1 { font-size: 2.5rem; }
          .hero-ctas { justify-content: center; }
          .floating-card { display: none; }
          .grid-2 { grid-template-columns: 1fr; gap: 40px; }
        }
      `}</style>
    </div>
  );
};

export default Home;
