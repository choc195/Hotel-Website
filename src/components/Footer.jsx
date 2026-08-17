import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaTripadvisor, FaArrowRight } from 'react-icons/fa';
import { HiLocationMarker, HiMail, HiPhone } from 'react-icons/hi';
import { contactInfo } from '../data/mockData';

export default function Footer() {
  const c = contactInfo;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-olive to-olive-dark text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-amber-400 to-gold" />
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="font-heading text-2xl font-bold bg-gradient-to-r from-gold to-amber-400 bg-clip-text text-transparent">
                Palm Inn Resort
              </h3>
              <div className="w-12 h-0.5 bg-gold/50 mt-2" />
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {c.aboutText?.slice(0, 120) + '...' || 'Premium hospitality with comfortable stays, exceptional dining and warm service for every guest.'}
            </p>
            <div className="flex gap-3">
              <a 
                href={c.socialMedia?.facebook || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 hover:scale-110 transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebook className="text-sm" />
              </a>
              <a 
                href={c.socialMedia?.instagram || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 hover:scale-110 transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram className="text-sm" />
              </a>
              <a 
                href={c.socialMedia?.twitter || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 hover:scale-110 transition-all duration-300"
                aria-label="Twitter"
              >
                <FaTwitter className="text-sm" />
              </a>
              <a 
                href={c.socialMedia?.youtube || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 hover:scale-110 transition-all duration-300"
                aria-label="YouTube"
              >
                <FaYoutube className="text-sm" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold-light">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: '#hero', label: 'Home' },
                { href: '#rooms', label: 'Our Rooms' },
                { href: '#amenities', label: 'Restaurant' },
                { href: '#gallery', label: 'Gallery' },
                { href: '#testimonials', label: 'Testimonials' },
                { href: '#contact', label: 'Contact Us' },
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-white/70 hover:text-gold text-sm transition-all duration-300 flex items-center gap-2 group"
                  >
                    <FaArrowRight className="text-gold/0 group-hover:text-gold/70 text-xs transition-all duration-300 group-hover:translate-x-1" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold-light">
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                <HiPhone className="text-gold mt-0.5 group-hover:scale-110 transition-transform" />
                <a href={`tel:${c.phone}`} className="text-sm hover:text-gold transition-colors">
                  {c.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                <HiMail className="text-gold mt-0.5 group-hover:scale-110 transition-transform" />
                <a href={`mailto:${c.email}`} className="text-sm hover:text-gold transition-colors break-all">
                  {c.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                <HiLocationMarker className="text-gold mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">{c.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-gold-light">
              Stay Connected
            </h4>
            <p className="text-white/70 text-sm mb-4">
              Subscribe for exclusive offers and updates.
            </p>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing!');
              }}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold/50 transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-gold to-amber-400 text-olive font-semibold px-4 py-2.5 rounded-lg text-sm hover:shadow-lg hover:shadow-gold/20 transition-all duration-300 hover:scale-[1.02]"
              >
                Subscribe Now
              </button>
            </form>
            
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/50 text-xs">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>{c.workingHours || '24/7 Available for enquiries'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            &copy; {currentYear} Palm Inn Resort & Restaurant. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/40 text-xs">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Cookie Policy</a>
          </div>
          <p className="text-white/30 text-xs">
            Made with <span className="text-red-400">❤</span> Nexora Lab  Technologies
          </p>
        </div>
      </div>
    </footer>
  );
}
