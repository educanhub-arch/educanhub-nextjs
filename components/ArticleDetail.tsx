"use client";

import React, { useState } from "react";
import { Clock, ArrowLeft, Share2, Lightbulb, CheckCircle2, ChevronRight, HelpCircle } from "lucide-react";
import { Article, Author } from "../types";

interface ArticleDetailProps {
  article: Article;
  author: Author;
  allArticles: Article[];
  onSelectArticle: (id: string) => void;
  savedIds: string[];
  onToggleSaved: (id: string, e: React.MouseEvent) => void;
  onBack: () => void;
}

export default function ArticleDetail({
  article,
  author,
  allArticles,
  onSelectArticle,
  savedIds,
  onToggleSaved,
  onBack
}: ArticleDetailProps) {
  const [activeHeading, setActiveHeading] = useState("Introduction");
  
  const [userHypothesis, setUserHypothesis] = useState("");
  const [socraticResult, setSocraticResult] = useState<string | null>(null);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const suggestions = allArticles
    .filter(a => a.id !== article.id)
    .slice(0, 3);

  const tableOfContents = [
    { id: "intro", title: "Introduction", refName: "Introduction" },
    { id: "cog-load", title: "The Need for Structure in the Information Age", refName: "The Need for Structure" },
    { id: "moats", title: "Managing Cognitive Load via Architecture", refName: "Managing Cognitive Load" },
    { id: "ai-synthesis", title: "AI tools as Synthesis Engines", refName: "AI as a Synthesis Engine" },
    { id: "concl", title: "Practical Socratic Applications", refName: "Practical Applications" },
  ];

  const handleShare = () => {
    if (typeof window !== "undefined") {
      const shareUrl = `${window.location.origin}/article/${article.id}`;
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert(`Asset link copied to clipboard: ${shareUrl}`);
      });
    }
  };

  const handleSocraticCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (userHypothesis.trim().length < 15) {
      alert("Please output a more comprehensive hypothesis (minimum 15 characters) so that the Socratic Auditor can audit your premise logic.");
      return;
    }
    setFeedbackLoading(true);
    setTimeout(() => {
      setFeedbackLoading(false);
      setSocraticResult(
        `[AUDIT STATEMENT APPROVED]: Elena Rostova's Synthesis model has analyzed your thesis. \n\nPremise Validity: Strong. Your text demonstrates an understanding of "structural boundaries" vs passive consumption. \n\nSocratic Challenge: How do you propose to mitigate algorithmic bias and confirmation loops when relying on AI to build your initial knowledge scaffolds? Consider incorporating Elena's recommended 'adversarial prompting checks' to safeguard your deep-learning integrity.`
      );
    }, 1500);
  };

  const isSaved = savedIds.includes(article.id);

  return (
    <div className="py-6 relative">
      
      {/* Header breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-[#c4c8c0]/60 pb-4 mb-8">
        <div className="flex items-center gap-2 text-xs font-sans text-[#444842]">
          <button 
            onClick={onBack}
            className="hover:text-[#182419] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Library
          </button>
          <ChevronRight className="w-3 h-3 text-[#c4c8c0]" />
          <span className="text-[#444842]/70 uppercase tracking-widest">{article.category}</span>
          <ChevronRight className="w-3 h-3 text-[#c4c8c0]" />
          <span className="text-[#182419] font-semibold truncate max-w-[200px]">{article.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="p-2 border border-[#c4c8c0] rounded-sm hover:bg-[#efeeeb] text-[#444842] hover:text-[#182419] transition-all flex items-center gap-1.5 text-xs font-sans cursor-pointer font-semibold"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>

          <button
            onClick={(e) => onToggleSaved(article.id, e)}
            className="p-2 border border-[#c4c8c0] rounded-sm hover:bg-[#efeeeb] text-[#444842] hover:text-[#182419] transition-all flex items-center gap-1.5 text-xs font-sans cursor-pointer font-semibold"
          >
            {isSaved ? "Saved" : "Save Essay"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Table of contents info */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 space-y-6">
            <div className="border-l border-[#c4c8c0] pl-4 space-y-4">
              <h4 className="font-sans text-[11px] font-bold text-[#182419] uppercase tracking-widest mb-2">
                Table of Contents
              </h4>
              <ul className="space-y-3 font-sans text-xs">
                {tableOfContents.map((toc) => {
                  const isActive = activeHeading === toc.refName;
                  return (
                    <li key={toc.id}>
                      <button
                        onClick={() => {
                          setActiveHeading(toc.refName);
                          if (typeof window !== "undefined") {
                            const element = document.getElementById(toc.id);
                            if (element) {
                              element.scrollIntoView({ behavior: "smooth", block: "center" });
                            }
                          }
                        }}
                        className={`text-left transition-all duration-200 cursor-pointer ${
                          isActive
                            ? "text-[#182419] font-bold border-l-2 border-[#182419] pl-2 -ml-[18px]"
                            : "text-[#444842]/70 hover:text-[#182419]"
                        }`}
                      >
                        {toc.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Reading stream */}
        <div className="lg:col-span-9 space-y-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[10px] uppercase font-bold tracking-widest bg-[#efeeeb] text-[#182419] px-2.5 py-1 rounded-sm">
                {article.category}
              </span>
              <span className="font-sans text-xs text-[#444842] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl md:text-[44px] font-bold text-[#182419] tracking-tight leading-[1.1]">
              {article.title}
            </h1>
          </div>

          <div className="overflow-hidden border border-[#c4c8c0] rounded-sm bg-gray-100 relative aspect-[16/9]">
            <img
              src={article.coverImage}
              alt="Editorial abstract"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose max-w-none text-[#182419] space-y-6 font-sans text-xs sm:text-sm leading-relaxed">
            <p id="intro">{article.content[0]}</p>

            <blockquote className="bg-[#f4f3f1] border-l-4 border-[#182419] p-5 my-6 rounded-sm">
              <p className="font-serif text-sm sm:text-base italic text-[#182419]/90 font-medium leading-relaxed">
                "We are moving from an era of rote memorization into synthesis where structures must hold first."
              </p>
            </blockquote>

            <h3 id="cog-load" className="font-serif text-lg sm:text-xl font-bold text-[#182419]">
              The Need for Structure in the Information Age
            </h3>
            <p>{article.content[1]}</p>

            <div className="bg-[#efeeeb] border border-[#c4c8c0] p-5 rounded-sm my-6 flex gap-4 items-start">
              <div className="p-2 bg-[#182419] text-[#faf9f6] rounded-sm">
                <Lightbulb className="w-5 h-5 text-[#5c614d]" />
              </div>
              <div>
                <h4 className="font-serif text-xs sm:text-sm font-bold text-[#182419]">Key Insight: The Scaffolding Effect</h4>
                <p className="font-sans text-[11.5px] sm:text-xs text-[#444842]">
                  Offloading basic outlines is the key to mastering high-order socratic logic.
                </p>
              </div>
            </div>

            <h3 id="moats" className="font-serif text-lg sm:text-xl font-bold text-[#182419]">Managing Cognitive Load</h3>
            <p>{article.content[2]}</p>

            {/* Custom Socratic check */}
            <div className="bg-[#f4f3f1] border border-[#c4c8c0] p-6 rounded-sm my-8 space-y-4">
              <div className="flex items-center gap-2 text-[#182419]">
                <HelpCircle className="w-5 h-5 text-[#5c614d]" />
                <h4 className="font-serif text-base font-bold">Interactive Socratic Auditor</h4>
              </div>

              {socraticResult ? (
                <div className="bg-[#faf9f6] p-4 rounded-sm border border-[#c4c8c0] space-y-2 animate-fade-in text-xs">
                  <div className="font-mono text-[10px] text-[#5c614d] font-bold flex items-center gap-1 uppercase">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />Completed
                  </div>
                  <p className="whitespace-pre-wrap text-[#444842]">{socraticResult}</p>
                </div>
              ) : (
                <form onSubmit={handleSocraticCheck} className="space-y-3">
                  <textarea
                    rows={3}
                    required
                    placeholder="Input your synthesis hypothesis regarding the text above..."
                    value={userHypothesis}
                    onChange={(e) => setUserHypothesis(e.target.value)}
                    className="w-full bg-white text-[#182419] text-xs p-3.5 rounded-sm border border-[#c4c8c0] focus:border-[#182419] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#182419] text-[#faf9f6]/95 hover:bg-[#5c614d] font-sans text-[11px] uppercase tracking-widest px-5 py-3 rounded-sm font-semibold cursor-pointer"
                  >
                    Audit My Premise
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Suggested read links */}
          <div className="pt-10 border-t border-[#c4c8c0]">
            <h4 className="font-serif text-lg font-bold text-[#182419] mb-4">Continue Reading</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {suggestions.map(s => (
                <div 
                  key={s.id}
                  onClick={() => onSelectArticle(s.id)}
                  className="cursor-pointer space-y-2 group border border-transparent hover:border-[#c4c8c0] p-2.5 rounded-sm transition-all"
                >
                  <div className="overflow-hidden bg-[#efeeeb] aspect-[4/3] rounded-sm">
                    <img
                      src={s.coverImage}
                      alt={s.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <h5 className="font-serif text-xs font-bold text-[#182419] line-clamp-2">{s.title}</h5>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
