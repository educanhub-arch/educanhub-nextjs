"use client";

import React, { useState } from "react";
import { Clock, Inbox, ArrowRight, Bookmark, BookmarkCheck, CheckCircle } from "lucide-react";
import { Article, Author } from "../types";

interface LibraryFeedProps {
  articles: Article[];
  authors: Author[];
  onSelectArticle: (id: string) => void;
  savedIds: string[];
  onToggleSaved: (id: string, e: React.MouseEvent) => void;
  initialFilter?: string;
}

export default function LibraryFeed({
  articles,
  authors,
  onSelectArticle,
  savedIds,
  onToggleSaved,
  initialFilter = ""
}: LibraryFeedProps) {
  const [selectedTag, setSelectedTag] = useState<string>(initialFilter);
  const [searchText, setSearchText] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);

  // Newsletter states
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subLoading, setSubLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      alert("Please enter a valid academic or professional email address.");
      return;
    }
    setSubLoading(true);
    setTimeout(() => {
      setSubLoading(false);
      setSubscribed(true);
      if (typeof window !== "undefined") {
        localStorage.setItem("subscribed_email", email);
      }
    }, 1200);
  };

  const allTagsSet = new Set<string>();
  articles.forEach(art => art.tags.forEach(t => allTagsSet.add(t)));
  const allTags = Array.from(allTagsSet);

  const filteredArticles = articles.filter(art => {
    const matchesTag = selectedTag ? art.tags.includes(selectedTag) || art.category === selectedTag : true;
    const matchesSearch = searchText
      ? art.title.toLowerCase().includes(searchText.toLowerCase()) ||
        art.excerpt.toLowerCase().includes(searchText.toLowerCase()) ||
        art.category.toLowerCase().includes(searchText.toLowerCase())
      : true;
    return matchesTag && matchesSearch;
  });

  const libraryFeatured = filteredArticles.find(a => a.id === "microeconomics-attention");
  const otherFiltered = libraryFeatured 
    ? filteredArticles.filter(a => a.id !== libraryFeatured.id)
    : filteredArticles;

  return (
    <div className="py-6">
      
      {/* Header section */}
      <div className="border-b border-[#c4c8c0] pb-8 mb-10">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div>
            <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#5c614d] uppercase block mb-2">
              ACADEMIC ARCHIVES
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-[#182419] tracking-tight">
              Insights & Guides
            </h1>
            <p className="font-serif text-xs md:text-sm text-[#444842] mt-2 max-w-xl italic">
              A curated catalog of structural briefs, economic deep dives, and Socratic cognitive breakdowns.
            </p>
          </div>

          {/* Search bar */}
          <div className="w-full md:w-80 relative">
            <input
              type="text"
              placeholder="Search library title or tags..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full bg-[#efeeeb] text-[#182419] placeholder-[#444842]/60 font-sans text-xs px-4 py-3 rounded-sm border border-[#c4c8c0] focus:border-[#182419] focus:outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left list column */}
        <div className="lg:col-span-8 space-y-10">
          
          {libraryFeatured && !selectedTag && !searchText && (
            <div className="group bg-white border border-[#c4c8c0] hover:border-[#182419] transition-all p-6 md:p-8 rounded-sm shadow-sm space-y-6">
              <div 
                onClick={() => onSelectArticle(libraryFeatured.id)}
                className="overflow-hidden bg-[#faf9f6] rounded-sm relative aspect-[21/9] cursor-pointer border border-[#c4c8c0]/50"
              >
                <img
                  src={libraryFeatured.coverImage}
                  alt={libraryFeatured.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700"
                />
              </div>

              <div className="flex gap-4 items-center text-[#444842] text-[11px]">
                <span className="font-sans font-bold uppercase tracking-widest text-[#5c614d]">
                  {libraryFeatured.category}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {libraryFeatured.readTime}
                </span>
                <span>•</span>
                <span>{libraryFeatured.date}</span>
              </div>

              <h2 
                onClick={() => onSelectArticle(libraryFeatured.id)}
                className="font-serif text-2xl md:text-3xl font-bold text-[#182419] cursor-pointer hover:text-[#5c614d] transition-colors leading-tight"
              >
                {libraryFeatured.title}
              </h2>

              <p className="font-sans text-xs md:text-sm text-[#444842] leading-relaxed">
                {libraryFeatured.excerpt}
              </p>

              <div className="flex justify-between items-center pt-4 border-t border-[#c4c8c0]/40">
                <button
                  onClick={() => onSelectArticle(libraryFeatured.id)}
                  className="bg-[#182419] text-[#faf9f6]/95 hover:bg-[#5c614d] font-sans text-xs uppercase tracking-widest px-5 py-3 rounded-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer"
                >
                  Read Full Article
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={(e) => onToggleSaved(libraryFeatured.id, e)}
                  className="p-2 border border-[#c4c8c0] rounded-sm hover:bg-[#efeeeb] text-[#182419] transition-all cursor-pointer"
                >
                  {savedIds.includes(libraryFeatured.id) ? (
                    <BookmarkCheck className="w-4 h-4 text-[#5c614d]" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Other listing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherFiltered.slice(0, visibleCount).map((article) => {
              const isSaved = savedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  className="group bg-white border border-[#c4c8c0] hover:border-[#182419] transition-all p-5 rounded-sm shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div 
                      onClick={() => onSelectArticle(article.id)}
                      className="overflow-hidden bg-[#faf9f6] rounded-sm mb-4 border border-[#c4c8c0]/50 aspect-[5/3] cursor-pointer"
                    >
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>

                    <div className="flex justify-between items-center text-[10px] uppercase font-sans tracking-widest text-[#5c614d] mb-2 font-semibold">
                      <span>{article.category}</span>
                      <span className="text-[#444842]/70 font-normal">{article.date}</span>
                    </div>

                    <h3
                      onClick={() => onSelectArticle(article.id)}
                      className="font-serif text-base font-bold text-[#182419] hover:text-[#5c614d] transition-colors cursor-pointer leading-snug line-clamp-2"
                    >
                      {article.title}
                    </h3>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-[#c4c8c0]/40 mt-4">
                    <button
                      onClick={() => onSelectArticle(article.id)}
                      className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#182419] inline-flex items-center gap-1 hover:translate-x-1 transition-transform"
                    >
                      Read Essay
                      <ArrowRight className="w-3" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          
          <div className="bg-[#f4f3f1] border border-[#c4c8c0] p-6 rounded-sm space-y-4">
            <div className="flex items-center gap-2 text-[#182419]">
              <Inbox className="w-4 h-4 text-[#5c614d]" />
              <h3 className="font-serif text-lg font-bold">The Weekly Brief</h3>
            </div>
            
            {subscribed ? (
              <div className="bg-[#182419] text-[#faf9f6] p-4 rounded-sm text-center space-y-2">
                <CheckCircle className="w-6 h-6 text-green-400 mx-auto" />
                <h4 className="font-sans text-xs font-bold uppercase tracking-wider">Subscribed</h4>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <input
                  type="email"
                  required
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white text-[#182419] text-xs px-3.5 py-3 rounded-sm border border-[#c4c8c0] focus:border-[#182419] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={subLoading}
                  className="w-full bg-[#1c2c1e] text-[#faf9f6] hover:bg-[#5c614d] font-sans text-[11px] uppercase tracking-widest py-3.5 rounded-sm font-semibold transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <div className="bg-white border border-[#c4c8c0] p-6 rounded-sm space-y-4">
            <h3 className="font-serif text-base font-bold text-[#182419]">Explore Topics</h3>
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className="font-sans text-xs px-3 py-1.5 rounded-sm bg-[#efeeeb] text-[#444842] hover:bg-[#c4c8c0]/55 cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
