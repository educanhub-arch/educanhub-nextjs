import React from "react";

interface FooterProps {
  onTabChange: (tab: string) => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  const handleScrollToTop = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    onTabChange(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#efeeeb] border-t border-[#c4c8c0] mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full px-6 py-12 max-w-[1140px] mx-auto">
        
        {/* Brand Info */}
        <div className="md:col-span-1 flex flex-col justify-between">
          <div>
            <span className="font-serif text-xl font-bold text-[#182419] tracking-tight mb-2 block">
              EduCanHub
            </span>
            <p className="font-sans text-xs text-[#444842] leading-relaxed max-w-xs">
              The Editorial Standard for Modern Learners. Bringing academic accuracy, microeconomics maps, and cognitive systems directly to your workflow.
            </p>
          </div>
          <p className="font-sans text-[11px] text-[#444842]/70 mt-6 md:mt-0">
            © {new Date().getFullYear()} EduCanHub. All rights reserved.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-sans text-[11px] font-bold text-[#182419] mb-4 uppercase tracking-widest">
            Navigation
          </h4>
          <ul className="space-y-3 font-sans text-xs text-[#444842]">
            <li>
              <a
                href="#home"
                onClick={(e) => handleScrollToTop(e, "Home")}
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Editorial Frontpage
              </a>
            </li>
            <li>
              <a
                href="#library"
                onClick={(e) => handleScrollToTop(e, "Library")}
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Insights Library
              </a>
            </li>
            <li>
              <a
                href="#topics"
                onClick={(e) => handleScrollToTop(e, "Topics")}
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Topics Hub
              </a>
            </li>
          </ul>
        </div>

        {/* Legal Column */}
        <div>
          <h4 className="font-sans text-[11px] font-bold text-[#182419] mb-4 uppercase tracking-widest">
            Editorial Policies
          </h4>
          <ul className="space-y-3 font-sans text-xs text-[#444842]">
            <li>
              <a
                href="#ethics"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Editorial Ethics Statement: EduCanHub commits to rigorous academic peer reviews, transparent LLM attribution guidelines, and no mock representation of theoretical models.");
                }}
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Ethics Statement
              </a>
            </li>
            <li>
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Privacy Policy: Your subscription is fully safe. We do not transmit tracking metadata or share emails with external third parties.");
                }}
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#terms"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Terms of Service: All articles, graphics, and Socratic scaffolding models belong exclusively to EduCanHub. Non-commercial reproduction with citation is encouraged.");
                }}
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* Connect Column */}
        <div>
          <h4 className="font-sans text-[11px] font-bold text-[#182419] mb-4 uppercase tracking-widest">
            Connect
          </h4>
          <ul className="space-y-3 font-sans text-xs text-[#444842]">
            <li>
              <a
                href="mailto:contact@educanhub.com"
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Editorial Desk
              </a>
            </li>
            <li>
              <a
                href="#newsletter"
                onClick={(e) => handleScrollToTop(e, "Library")}
                className="hover:text-[#182419] transition-colors underline decoration-[#182419]/25 hover:decoration-[#182419]"
              >
                Weekly Brief subscription
              </a>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
}
