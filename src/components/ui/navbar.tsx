'use client';

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { MenuToggleIcon } from "./menu-toggle-icon";
import { X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      // Scroll spy to detect active section
      const sections = links.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Update underline position when active section changes or window resizes
    const updateUnderline = () => {
      if (activeSection) {
        const activeIndex = links.findIndex(
          (link) => link.href.substring(1) === activeSection
        );
        const activeLink = linkRefs.current[activeIndex];
        const container = activeLink?.parentElement;

        if (activeLink && container) {
          const containerRect = container.getBoundingClientRect();
          const linkRect = activeLink.getBoundingClientRect();
          setUnderlineStyle({
            left: linkRect.left - containerRect.left,
            width: linkRect.width,
          });
        }
      }
    };

    updateUnderline();
    window.addEventListener("resize", updateUnderline);
    return () => window.removeEventListener("resize", updateUnderline);
  }, [activeSection]);

  useEffect(() => {
    // Prevent body scroll when mobile menu is open
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4">
        <nav
          className={`w-full md:w-[70%] rounded-full border transition-all duration-300 ${
            scrolled
              ? "border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_0_40px_rgba(255,255,255,0.1)]"
              : "border-white/5 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12)_0,_transparent_45%),radial-gradient(circle_at_bottom,_rgba(0,0,0,1)_0,_#020617_55%)] backdrop-blur-0"
          }`}
        >
          <div className="mx-auto flex items-center justify-between px-6 py-4">
            <Link href="#" className="text-lg font-semibold tracking-[0.25em] uppercase">
              <span className="text-white">Dalton</span>
            </Link>

            {/* Desktop/Tablet Navigation with animated sliding underline */}
            <div className="hidden gap-8 text-sm text-zinc-300 md:flex">
              <div className="relative flex items-center gap-8">
                {links.map((link, index) => {
                  const sectionId = link.href.substring(1);
                  const isActive = activeSection === sectionId;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      ref={(el) => {
                        linkRefs.current[index] = el;
                      }}
                      className="relative py-2 transition-colors hover:text-white"
                    >
                      <span className={isActive ? "text-white" : ""}>
                        {link.label}
                      </span>
                    </Link>
                  );
                })}
                {/* Sliding underline indicator */}
                {activeSection && (
                  <span
                    className="absolute bottom-0 h-0.5 bg-white transition-all duration-300 ease-in-out"
                    style={{
                      left: `${underlineStyle.left}px`,
                      width: `${underlineStyle.width}px`,
                    }}
                  />
                )}
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 items-center justify-center text-white md:hidden"
              aria-label="Toggle menu"
            >
              <MenuToggleIcon open={mobileMenuOpen} className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay & Panel */}
      <>
        {/* Backdrop */}
        <div
          className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
            mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />
        
        {/* Slide-in Menu Panel */}
        <div
          className={`fixed inset-0 z-50 w-full bg-black border-b border-white/10 px-8 py-20 transition-transform duration-300 ease-in-out md:hidden ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          {/* Close Button */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-white/40 hover:bg-white/10"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col gap-6">
            {links.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`text-lg font-medium transition-colors ${
                    isActive ? "text-white" : "text-zinc-300"
                  } hover:text-white`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </>
    </>
  );
}


