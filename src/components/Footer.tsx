import { Link } from "react-router-dom";
import { businessInfo } from "@/data/business";
import { services } from "@/data/services";
import { areas } from "@/data/areas";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest text-limestone pt-16 pb-24 md:pb-8 font-onest">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand & Contact */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="font-newsreader font-bold text-2xl tracking-tight text-white block mb-2">
                Cut ’n’ Edge
              </span>
              <p className="text-limestone/80 text-[15px] leading-relaxed max-w-xs">
                North Leeds garden services made easier to arrange and easier to trust.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a href={`tel:${businessInfo.telephone.replace(/\s+/g, '')}`} className="text-white hover:text-clay transition-colors text-[15px]">
                {businessInfo.telephone}
              </a>
              <a href={`mailto:${businessInfo.email}`} className="text-white hover:text-clay transition-colors text-[15px]">
                {businessInfo.email}
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-medium mb-6 text-sm tracking-wider uppercase">Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map(s => (
                <li key={s.id}>
                  <Link to={`/services/${s.slug}`} className="text-limestone/80 hover:text-white transition-colors text-[15px]">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h3 className="text-white font-medium mb-6 text-sm tracking-wider uppercase">Areas</h3>
            <ul className="flex flex-col gap-3">
              {areas.map(a => (
                <li key={a.id}>
                  <Link to={`/areas/${a.slug}`} className="text-limestone/80 hover:text-white transition-colors text-[15px]">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-medium mb-6 text-sm tracking-wider uppercase">Company</h3>
            <ul className="flex flex-col gap-3">
              <li><Link to="/about" className="text-limestone/80 hover:text-white transition-colors text-[15px]">About</Link></li>
              <li><Link to="/our-work" className="text-limestone/80 hover:text-white transition-colors text-[15px]">Our Work</Link></li>
              <li><Link to="/reviews" className="text-limestone/80 hover:text-white transition-colors text-[15px]">Reviews</Link></li>
              <li><Link to="/advice" className="text-limestone/80 hover:text-white transition-colors text-[15px]">Advice</Link></li>
              <li><Link to="/contact" className="text-limestone/80 hover:text-white transition-colors text-[15px]">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 text-[10px] uppercase tracking-wider text-mist">
          <div className="flex flex-col gap-2 opacity-60 lg:flex-row lg:gap-6">
            <span>{businessInfo.legalName} ({businessInfo.companyNumber})</span>
            <span className="hidden lg:inline">|</span>
            <span>Registered {businessInfo.registered}</span>
            <span className="hidden lg:inline">|</span>
            <span className="italic">Office: {businessInfo.registeredOffice} ({businessInfo.officeDisclaimer})</span>
          </div>
          <div className="flex flex-wrap gap-6 font-bold">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookie Settings</Link>
            <span className="opacity-40 uppercase">&copy; {currentYear} North Leeds Garden Services</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
