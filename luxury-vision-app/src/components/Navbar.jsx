import React from "react";

export default function Navbar() {
  const navLinks = ["Services", "About Us", "Projects", "Team", "Contacts"];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 lg:px-16 py-5">
      {/* Logo */}
      <div className="text-foreground text-xl font-semibold tracking-tight">
        SENTINEL
      </div>

      {/* Center Links */}
      <div className="hidden md:flex gap-8">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest"
          >
            {link}
          </a>
        ))}
      </div>

      {/* CTA Button */}
      <button
        className="hidden md:inline-flex bg-nav-button text-foreground hover:bg-nav-button/80 active:scale-[0.97] transition-all rounded-lg uppercase text-xs tracking-widest px-6 py-3 font-semibold"
      >
        Get Quote
      </button>
    </nav>
  );
}
