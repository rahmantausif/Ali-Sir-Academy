import { siteContent } from '../data/content';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, Book as BookIcon, Target, Users, Zap } from 'lucide-react';

const Book = () => {
  return (
    <div className="book-page">
      <section className="section bg-primary header-simple">
        <div className="container text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-2 serif italic"
          >
            {siteContent.book.title}
          </motion.h1>
          <p className="subtitle uppercase text-gold">{siteContent.book.tagline}</p>
        </div>
      </section>

      <section className="section bg-white pb-0">
        <div className="container grid-book">
          <motion.div 
            className="book-preview"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="book-main-mockup">
              <img src={siteContent.book.coverImage} alt={siteContent.book.title} className="main-cover shadow" />
              <div className="badge-september">Sept 2026</div>
            </div>
            
            <div className="book-spec-list mt-4">
              <div className="spec-item">
                <Target size={20} className="text-gold" />
                <span>NCERT Complete Syllabus</span>
              </div>
              <div className="spec-item">
                <Users size={20} className="text-gold" />
                <span>Class 10th Specialty</span>
              </div>
              <div className="spec-item">
                <Zap size={20} className="text-gold" />
                <span>Board Exam Optimized</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="book-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="mb-4">Why This Book is Different</h2>
            <p className="description-text mb-5">{siteContent.book.description}</p>
            
            <div className="features-grid">
              {siteContent.book.features.map((feature, i) => (
                <div key={i} className="feature-pill">
                  <CheckCircle size={18} className="text-sage" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="cta-box mt-5">
              <h4 className="serif italic mb-3">Master Science with Self-Study</h4>
              <p className="mb-4">"The main purpose of this book is to increase the students knowledge in low costs."</p>
              <Link to="/checkout" className="btn btn-primary">Buy Now - ₹299</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery / Sneak Peek Section */}
      <section className="section bg-primary mt-5">
        <div className="container">
          <div className="text-center mb-5">
             <h2 className="serif">A Sneak Peek Inside</h2>
             <p className="text-secondary">Explore sample pages and the structure of our material.</p>
          </div>
          
          <div className="gallery-grid">
            {siteContent.book.galleryPlaceholder.map((img) => (
              <motion.div 
                key={img.id} 
                className="gallery-item"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="img-wrapper">
                  <img src={img.url} alt={img.label} className="shadow" />
                  <div className="img-overlay">
                    <span>{img.label}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-5">
            <p className="italic text-secondary">Note: Final book design and pages may vary slightly. Official release Sept 2026.</p>
          </div>
        </div>
      </section>

      <style jsx>{`
        .header-simple { padding-top: 180px; padding-bottom: 80px; }
        .grid-book { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: flex-start; }
        
        .book-main-mockup { position: relative; }
        .main-cover { width: 100%; border-radius: 4px 12px 12px 4px; box-shadow: 25px 35px 70px rgba(0,0,0,0.2); }
        .badge-september { position: absolute; top: 20px; right: -15px; background: var(--accent-gold); color: white; padding: 8px 20px; border-radius: 4px; font-weight: bold; transform: rotate(5deg); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
        
        .book-spec-list { display: flex; flex-direction: column; gap: 15px; padding: 25px; background: var(--white); border-radius: 12px; border: 1px solid var(--border-color); }
        .spec-item { display: flex; align-items: center; gap: 15px; font-weight: 500; font-size: 15px; }
        
        .description-text { font-size: 1.15rem; color: var(--text-secondary); line-height: 1.8; }
        .features-grid { display: grid; grid-template-columns: 1fr; gap: 15px; }
        .feature-pill { display: flex; align-items: center; gap: 12px; background: var(--bg-primary); padding: 12px 20px; border-radius: 30px; font-size: 15px; color: var(--text-secondary); }
        
        .cta-box { padding: 40px; border-radius: 12px; background: white; border-left: 5px solid var(--accent-gold); box-shadow: 0 15px 30px rgba(0,0,0,0.05); }
        .btn.disabled { opacity: 0.7; cursor: not-allowed; }
        
        .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 30px; }
        .gallery-item { cursor: pointer; }
        .img-wrapper { position: relative; overflow: hidden; border-radius: 12px; }
        .img-wrapper img { width: 100%; height: 350px; object-fit: cover; transition: transform 0.5s ease; }
        .img-overlay { position: absolute; bottom: 0; left: 0; width: 100%; padding: 20px; background: linear-gradient(to top, rgba(0,0,0,0.7), transparent); color: white; font-weight: bold; opacity: 0; transition: opacity 0.3s; }
        .gallery-item:hover .img-overlay { opacity: 1; }
        .gallery-item:hover img { transform: scale(1.1); }
        
        .pb-0 { padding-bottom: 0; }
        
        @media (max-width: 768px) {
          .grid-book { grid-template-columns: 1fr; gap: 40px; }
          .book-preview { order: 1; }
          .book-content { order: 2; }
          .gallery-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Book;
