"use client";

import React, { useState, useEffect } from "react";
import { X, Search, ArrowRight } from "lucide-react";
import { Article } from "../types";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  onSelectArticle: (id: string) => void;
}

export default function SearchModal({
  isOpen,
  onClose,
  articles,
  onSelectArticle,
}: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (isOpen) {
      setQuery("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const results = query.trim()
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 bg-[#faf9f6]/98 z-[100] p-6 flex flex-col items-center justify-start overflow-y-auto">
      <div className="w-full max-w-2xl flex justify-end mb-8 pt-4">
        <button
          onClick={onClose}
          className="p-2 border border-[#c4c8c0] hover:bg-[#efeeeb] hover:border-[#182419] rounded-full text-[#182419] font-bold flex items-center gap-1 text-xs"
        >
          <X className="w-4 h-4" />
          Close
        </button>
      </div>

      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-2">
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#5c614d] uppercase">
            INTELLIGENT EXPLORATION
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#182419]">Search the Curated Archives</h2>
        </div>

        <div className="relative">
          <input
            type="text"
            autoFocus
            placeholder="Search keywords..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-[#efeeeb] text-[#182419] placeholder-[#444842]/65 font-serif text-base px-6 py-4 rounded-sm border border-[#c4c8c0] focus:border-[#182419] focus:outline-none"
          />
        </div>

        <div className="space-y-4 pt-4">
          {query.trim() === "" ? (
            <div className="text-center text-[#444842]/70 text-xs">
              Search by title or category (e.g. Attention, Socratic).
            </div>
          ) : results.length === 0 ? (
            <div className="text-center text-xs text-[#444842]/80 italic">No results found for "{query}".</div>
          ) : (
            <div className="space-y-3">
              {results.map((article) => (
                <div
                  key={article.id}
                  onClick={() => {
                    onSelectArticle(article.id);
                    onClose();
                  }}
                  className="group bg-white p-4 rounded-sm border border-[#c4c8c0] hover:border-[#182419] cursor-pointer flex justify-between items-center"
                >
                  <div className="max-w-[90%]">
                    <span className="text-[10px] font-bold text-[#5c614d] block uppercase">{article.category}</span>
                    <h4 className="font-serif text-sm font-bold text-[#182419] group-hover:text-[#5c614d]">{article.title}</h4>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#c4c8c0] group-hover:text-[#182419]" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
