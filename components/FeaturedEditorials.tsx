"use client";

import React from "react";
import { Clock, ArrowRight, Bookmark, BookmarkCheck } from "lucide-react";
import { Article } from "../types";

interface FeaturedEditorialsProps {
  featuredArticles: Article[];
  onSelectArticle: (id: string) => void;
  savedIds: string[];
  onToggleSaved: (id: string, e: React.MouseEvent) => void;
  onTabChange: (tab: string) => void;
}

export default function FeaturedEditorials({
  featuredArticles,
  onSelectArticle,
  savedIds,
  onToggleSaved,
  onTabChange
}: FeaturedEditorialsProps) {
  const showcaseArticle = featuredArticles.find(a => a.id === "structuring-clarity") || featuredArticles[0];
  const gridArticles = featuredArticles.filter(a => a.id !== showcaseArticle.id);

  return (
    <div className="space-y-16 py-8">
      
      {/* 1. Grand Editorial Slogan Banner */}
      <div className="text-center max-w-3xl mx-auto px-4 animate-fade-in">
        <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#5c614d] uppercase block mb-3">
          ESTABLISHED IN 2024 • THE ACADEMIC PRINT
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-[#182419] tracking-tight leading-[1.1] mb-4">
          Structuring the scaffold of modern comprehension.
        </h1>
        <p className="font-serif text-sm md:text-base text-[#444842]/80 italic max-w-2xl mx-auto">
          "In an age of infinite digital fragments, synthesizing original conceptual architecture represents the ultimate scholastic competitive edge."
        </p>
        <div className="h-[1px] w-16 bg-[#c4c8c0] mx-auto mt-6" />
      </div>

      {/* 2. Headline Showcase Hero */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#f4f3f1] border border-[#c4c8c0] rounded-sm p-6 md:p-8 animate-fade-in">
        <div className="md:col-span-7 space-y-6">
          <div className="flex gap-4 items-center">
            <span className="font-sans text-[10px] uppercase tracking-widest bg-[#182419] text-[#faf9f6]/95 px-2.5 py-1 rounded-sm font-semibold">
              {showcaseArticle.category}
            </span>
            <span className="font-sans text-[11px] text-[#444842] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {showcaseArticle.readTime}
            </span>
          </div>

          <h2 className="font-serif text-3xl md:text-[42px] font-bold text-[#182419] tracking-tight leading-[1.1] hover:text-[#5c614d] transition-colors cursor-pointer"
              onClick={() => onSelectArticle(showcaseArticle.id)}>
            {showcaseArticle.title}
          </h2>

          <p className="font-sans text-xs md:text-sm text-[#444842] leading-relaxed">
            {showcaseArticle.excerpt}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={() => onSelectArticle(showcaseArticle.id)}
              className="bg-[#182419] text-[#faf9f6] hover:bg-[#5c614d] font-sans text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition-colors font-semibold flex items-center gap-2 cursor-pointer group"
            >
              Explore Insight
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onSelectArticle("microeconomics-attention")}
              className="font-sans text-xs uppercase tracking-widest text-[#182419] border border-[#c4c8c0] hover:bg-[#efeeeb] px-6 py-3 rounded-sm transition-all font-semibold cursor-pointer"
            >
              View Economics
            </button>
            <button
              onClick={(e) => onToggleSaved(showcaseArticle.id, e)}
              className="p-3 border border-[#c4c8c0] rounded-sm hover:bg-[#efeeeb] text-[#182419] transition-all cursor-pointer"
              title={savedIds.includes(showcaseArticle.id) ? "Saved" : "Save article"}
            >
              {savedIds.includes(showcaseArticle.id) ? (
                <BookmarkCheck className="w-4 h-4 text-[#5c614d]" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Hero Geometric Image */}
        <div className="md:col-span-5 relative group cursor-pointer" onClick={() => onSelectArticle(showcaseArticle.id)}>
          <div className="overflow-hidden border border-[#c4c8c0] bg-white rounded-sm shadow-sm aspect-[4/3] relative">
            <img
              src={showcaseArticle.coverImage}
              alt="Structuring Clarity"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-[#182419]/5 mix-blend-multiply" />
          </div>
        </div>
      </div>

      {/* 3. Featured Secondary Editorials Grid */}
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b border-[#c4c8c0] pb-3">
          <h3 className="font-serif text-lg font-bold text-[#182419] italic">
            Essential Essays & Analyses
          </h3>
          <button
            onClick={() => onTabChange("Library")}
            className="font-sans text-[11px] uppercase tracking-widest text-[#5c614d] hover:text-[#182419] transition-colors font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            Access Full Library
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {gridArticles.map((article) => {
            const isSaved = savedIds.includes(article.id);
            return (
              <article
                key={article.id}
                className="group flex flex-col justify-between bg-white border border-[#c4c8c0] hover:border-[#182419] transition-colors p-5 rounded-sm shadow-sm animate-fade-in"
              >
                <div>
                  <div 
                    onClick={() => onSelectArticle(article.id)}
                    className="overflow-hidden bg-gray-100 rounded-sm mb-4 border border-[#c4c8c0]/60 relative aspect-[16/10] cursor-pointer"
                  >
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  <div className="flex justify-between items-center mb-2.5">
                    <span className="font-sans text-[9px] uppercase tracking-widest font-bold text-[#5c614d]">
                      {article.category}
                    </span>
                    <span className="font-sans text-[10px] text-[#444842]/70">
                      {article.date}
                    </span>
                  </div>

                  <h4 
                    onClick={() => onSelectArticle(article.id)}
                    className="font-serif text-base md:text-lg font-semibold text-[#182419] tracking-tight leading-snug group-hover:text-[#5c614d] transition-colors cursor-pointer mb-2"
                  >
                    {article.title}
                  </h4>

                  <p className="font-sans text-xs text-[#444842] mb-4 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-[#c4c8c0]/40 mt-2">
                  <button
                    onClick={() => onSelectArticle(article.id)}
                    className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#182419] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 cursor-pointer"
                  >
                    Read Essay
                    <ArrowRight className="w-3" />
                  </button>

                  <button
                    onClick={(e) => onToggleSaved(article.id, e)}
                    className="p-1 px-2 rounded-sm border border-transparent hover:border-[#c4c8c0] text-[#444842] hover:text-[#182419] transition-all cursor-pointer"
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-3.5 h-3.5 text-[#5c614d]" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

    </div>
  );
}
