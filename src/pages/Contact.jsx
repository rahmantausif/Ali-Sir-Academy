import { siteContent } from '../data/content';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <div className="contact-page">
      <section className="section bg-primary header-simple">
        <div className="container text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2"
          >
            Get In Touch
          </motion.h1>
          <p className="subtitle uppercase">Questions, Media Inquiries, or Just a Hello.</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid-contact">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="mb-4">Connect Directly</h2>
            <p className="mb-5 color-secondary">Ali Sir values direct communication with his students and parents. Please use the form or the details below to reach out.</p>
            
            <div className="info-item mb-4">
              <Mail className="icon-sage" />
              <div>
                <h4 className="serif">Email</h4>
                <p>{siteContent.contact.email}</p>
              </div>
            </div>
            
            <div className="info-item mb-4">
              <Phone className="icon-sage" />
              <div>
                <h4 className="serif">Mobile</h4>
                <p>{siteContent.contact.mobile}</p>
              </div>
            </div>
            
            <div className="info-item mb-4">
              <MapPin className="icon-sage" />
              <div>
                <h4 className="serif">Location</h4>
                <p>{siteContent.contact.address}</p>
              </div>
            </div>
            
            <div className="social-connect mt-5">
              <h4 className="serif mb-3">Follow The Journey</h4>
              <div className="social-links">
                {siteContent.contact.socials.map((social, i) => (
                  <a key={i} href={social.url} className="social-btn">{social.platform}</a>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="contact-form-container"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form 
              action={`https://formspree.io/f/${siteContent.contact.formspreeId}`} 
              method="POST"
              className="premium-form"
            >
              <div className="form-group mb-4">
                <label>Your Name</label>
                <input type="text" name="name" placeholder="John Doe" required />
              </div>
              
              <div className="form-group mb-4">
                <label>Email Address</label>
                <input type="email" name="_replyto" placeholder="john@example.com" required />
              </div>
              
              <div className="form-group mb-4">
                <label>Message</label>
                <textarea name="message" rows="6" placeholder="Your reflections or questions..." required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary w-full flex-center gap-2">
                Send Message <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .header-simple { padding-top: 180px; padding-bottom: 80px; }
        .grid-contact { display: grid; grid-template-columns: 1fr 1.5fr; gap: 80px; align-items: flex-start; }
        
        .color-secondary { color: var(--text-secondary); }
        .icon-sage { color: var(--accent-sage); margin-right: 16px; }
        .info-item { display: flex; align-items: flex-start; }
        .info-item h4 { font-size: 18px; margin-bottom: 4px; }
        
        .social-links { display: flex; gap: 16px; }
        .social-btn { padding: 8px 16px; border: 1px solid var(--border-color); border-radius: 4px; font-size: 14px; transition: var(--transition-smooth); }
        .social-btn:hover { border-color: var(--accent-sage); color: var(--accent-sage); }
        
        .premium-form { background: var(--bg-primary); padding: 40px; border-radius: 12px; border: 1px solid var(--border-color); box-shadow: 0 20px 40px rgba(0,0,0,0.05); }
        .form-group label { display: block; font-size: 14px; font-weight: 500; margin-bottom: 8px; color: var(--text-primary); text-transform: uppercase; letter-spacing: 0.05em; }
        .form-group input, .form-group textarea { width: 100%; padding: 14px; border: 1px solid var(--border-color); border-radius: 4px; background: var(--white); font-family: var(--font-sans); color: var(--text-primary); transition: var(--transition-smooth); }
        .form-group input:focus, .form-group textarea:focus { outline: none; border-color: var(--accent-gold); box-shadow: 0 0 0 2px rgba(197, 160, 89, 0.1); }
        
        .w-full { width: 100%; }
        .flex-center { display: flex; align-items: center; justify-content: center; }
        .gap-2 { gap: 8px; }
        
        @media (max-width: 768px) {
          .grid-contact { grid-template-columns: 1fr; gap: 40px; }
          .contact-info { order: 2; }
          .contact-form-container { order: 1; }
          .premium-form { padding: 24px; }
        }
      `}</style>
    </div>
  );
};

export default Contact;
