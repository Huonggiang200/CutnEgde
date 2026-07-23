import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { businessInfo } from "@/data/business";
import { Menu, X } from "lucide-react";
import { ClippedButton } from "./ClippedButton";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Our Work", href: "/our-work" },
    { name: "Areas", href: "/areas" },
    { name: "About", href: "/about" },
    { name: "Advice", href: "/advice" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b border-mist",
        isScrolled ? "bg-limestone shadow-sm" : "bg-limestone"
      )}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm">
            <div className="w-10 h-10 bg-forest flex items-center justify-center text-limestone font-bold text-xl italic font-newsreader">C</div>
            <div className="leading-none hidden sm:block">
              <p className="font-onest font-extrabold tracking-tight text-forest text-lg uppercase">Cut 'n' Edge</p>
              <p className="font-onest text-[10px] tracking-widest text-moss uppercase mt-0.5">Garden Services Ltd</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="relative font-onest font-medium text-forest hover:text-clay transition-colors text-sm after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-[1px] after:bg-forest after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-6 border-l border-moss/20 pl-6">
              <a
                href={`tel:${businessInfo.telephone.replace(/\s+/g, '')}`}
                className="font-onest font-semibold text-forest hover:text-clay transition-colors text-sm"
              >
                {businessInfo.telephone}
              </a>
              <ClippedButton href="/get-a-quote">Get a garden quote</ClippedButton>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 -mr-2 text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-limestone absolute top-20 inset-x-0 border-t border-moss/10 shadow-lg pb-safe">
          <nav className="px-4 pt-4 pb-6 flex flex-col gap-4">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="block font-newsreader text-2xl text-charcoal"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-moss/20 flex flex-col gap-4">
               <a
                href={`tel:${businessInfo.telephone.replace(/\s+/g, '')}`}
                className="font-onest text-lg text-forest"
              >
                Call {businessInfo.telephone}
              </a>
              <Link
                to="/get-a-quote"
                className="font-onest font-medium bg-forest text-white text-center py-4 rounded-sm"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get a garden quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
