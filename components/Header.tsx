"use client";

import React, { useState } from "react";
import { Search, Menu, X, Bookmark } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  openSearch: () => void;
  savedCount: number;
  onOpenBookmarks: () => void;
}

export default function Header({
  activeTab,
  onTabChange,
  openSearch,
  savedCount,
  onOpenBookmarks
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { label: "Study Tips", value: "Study Tips" },
    { label: "Economics", value: "Economics" },
    { label: "AI Tools", value: "AI Tools" },
    { label: "Library", value: "Library" },
    { label: "Topics Hub", value: "Topics" },
  ];

  return (
    <nav className="bg-[#faf9f6]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#c4c8c0] transition-all duration-300">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-[1140px] mx-auto">
        
        {/* Brand Logo */}
        <button
          onClick={() => {
            onTabChange("Home");
            setMobileMenuOpen(false);
          }}
          className="font-serif text-2xl font-bold tracking-tight text-[#182419] flex items-center gap-2 cursor-pointer hover:opacity-90 transition-all font-serif"
        >
          <span className="bg-[#182419] text-[#faf9f6] w-8 h-8 rounded-sm inline-flex items-center justify-center font-bold text-lg font-serif">
            E
          </span>
          <span>EduCanHub</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => {
            const isActive = activeTab === link.value;
            return (
              <button
                key={link.value}
                onClick={() => onTabChange(link.value)}
                className={`font-sans text-xs uppercase tracking-widest transition-all duration-300 relative py-1 cursor-pointer hover:text-[#182419] font-semibold ${
                  isActive
                    ? "text-[#182419] border-b-2 border-[#182419]"
                    : "text-[#444842]/80"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          
          {/* Bookmarks saved count */}
          <button
            onClick={onOpenBookmarks}
            className="relative p-2 text-[#182419] hover:bg-[#efeeeb] rounded-full transition-all duration-200"
            title="Saved Reading List"
          >
            <Bookmark className="w-4 h-4" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#5c614d] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-bold">
                {savedCount}
              </span>
            )}
          </button>

          {/* Search trigger */}
          <button
            onClick={openSearch}
            className="p-2 text-[#444842] hover:text-[#182419] hover:bg-[#efeeeb] rounded-full transition-all duration-200 cursor-pointer"
            title="Search Archives"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => onTabChange("Library")}
            className="hidden md:block bg-[#182419] text-[#faf9f6] font-sans text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-[#5c614d] transition-colors font-semibold"
          >
            Subscribe
          </button>

          {/* Hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#182419] p-2 hover:bg-[#efeeeb] rounded-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#faf9f6] border-b border-[#c4c8c0] px-6 py-4 animate-fade-in">
          <div className="flex flex-col gap-4">
            {links.map((link) => {
              const isActive = activeTab === link.value;
              return (
                <button
                  key={link.value}
                  onClick={() => {
                    onTabChange(link.value);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left font-sans text-xs uppercase tracking-wider py-2 font-semibold ${
                    isActive ? "text-[#182419]" : "text-[#444842]"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              onClick={() => {
                onTabChange("Library");
                setMobileMenuOpen(false);
              }}
              className="w-full text-center bg-[#182419] text-[#faf9f6] font-sans text-xs uppercase tracking-widest py-3 rounded-sm hover:bg-[#5c614d] transition-colors font-semibold mt-2"
            >
              Subscribe To Brief
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
