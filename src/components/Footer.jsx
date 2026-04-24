import { siteContent } from '../data/content';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3 className="serif">{siteContent.brand.name}</h3>
          <p className="tagline">{siteContent.brand.tagline}</p>
        </div>
        
        <div className="footer-nav">
          <h4 className="serif">Explore</h4>
          {siteContent.navigation.map((link, index) => (
            <a key={index} href={link.path} className="footer-link">{link.label}</a>
          ))}
        </div>
        
        <div className="footer-socials">
          <h4 className="serif">Connect</h4>
          {siteContent.contact.socials.map((social, index) => (
            <a key={index} href={social.url} className="footer-link">{social.platform}</a>
          ))}
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>{siteContent.footer.copyright}</p>
          <p className="designer">Designed with Elegance</p>
        </div>
      </div>
      
      <style jsx>{`
        .footer {
          background-color: var(--white);
          padding: 80px 0 20px;
          border-top: 1px solid var(--border-color);
          margin-top: 80px;
        }
        
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 60px;
        }
        
        .footer-brand h3 {
          font-size: 24px;
          margin-bottom: 12px;
        }
        
        .tagline {
          font-size: 14px;
          color: var(--text-secondary);
          max-width: 300px;
        }
        
        .footer-nav h4, .footer-socials h4 {
          font-size: 18px;
          margin-bottom: 20px;
          color: var(--text-primary);
        }
        
        .footer-link {
          display: block;
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 8px;
          transition: var(--transition-smooth);
        }
        
        .footer-link:hover {
          color: var(--accent-sage);
          transform: translateX(5px);
        }
        
        .footer-bottom {
          padding-top: 40px;
          border-top: 1px solid var(--border-color);
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .footer-bottom .container {
          display: flex;
          justify-content: space-between;
        }
        
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .tagline {
            margin: 0 auto;
          }
          
          .footer-bottom .container {
            flex-direction: column;
            gap: 10px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
