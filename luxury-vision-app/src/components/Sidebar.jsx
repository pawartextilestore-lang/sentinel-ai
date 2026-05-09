import React, { useState } from "react";
import { LayoutDashboard, Zap, Shield, Menu, X } from "lucide-react";

export default function Sidebar({ currentPage, onPageChange, vaultCount }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    {
      id: "landing",
      label: "Landing",
      icon: LayoutDashboard,
      description: "Home",
    },
    { id: "lab", label: "Lab", icon: Zap, description: "Neural Processing" },
    { id: "vault", label: "Vault", icon: Shield, description: "Distilled IQ" },
  ];

  const handleNavigation = (pageId) => {
    onPageChange(pageId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-40 md:hidden p-3 bg-primary text-primary-foreground rounded-lg hover:brightness-110 transition-all"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <nav
        className={`fixed left-0 top-0 h-screen w-64 md:w-24 bg-secondary/80 backdrop-blur-xl border-r border-border z-30 flex flex-col items-center py-12 justify-between transition-all duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="text-primary font-bold text-2xl md:text-lg tracking-tight">
          L
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-8 flex-1 justify-center w-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`p-4 rounded-xl transition-all mx-4 md:mx-auto flex md:flex items-center md:justify-center gap-3 md:gap-0 w-full md:w-auto md:p-3 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
                title={item.description}
              >
                <Icon size={20} />
                <span className="md:hidden text-sm font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Status Indicator */}
        <div className="flex flex-col items-center gap-3 w-full px-4">
          {currentPage === "vault" && (
            <div className="text-xs text-primary font-bold uppercase tracking-wider">
              {vaultCount} Items
            </div>
          )}
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs text-muted-foreground uppercase tracking-widest hidden md:block">
            Online
          </span>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
