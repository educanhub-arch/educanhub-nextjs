"use client";

import React from "react";
import { X, Bookmark, Trash2 } from "lucide-react";
import { Article } from "../types";

interface SavedArticlesPanelProps {
  isOpen: boolean;
  onClose: () => void;
  savedArticles: Article[];
  onRemoveBookmark: (id: string, e: React.MouseEvent) => void;
  onSelectArticle: (id: string) => void;
}

export default function SavedArticlesPanel({
  isOpen,
  onClose,
  savedArticles,
  onRemoveBookmark,
  onSelectArticle,
}: SavedArticlesPanelProps) {
  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 z-50 cursor-pointer"
      />

      <div className="fixed top-0 right-0 h-full w-full max-w-[380px] bg-[#faf9f6] border-l border-[#c4c8c0] z-50 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 transform translate-x-0">
        <div>
          <div className="flex justify-between items-center border-b border-[#c4c8c0] pb-4 mb-6">
            <div className="flex items-center gap-2 text-[#182419]">
              <Bookmark className="w-5 h-5 text-[#5c614d]" />
              <h3 className="font-serif text-lg font-bold">Saved Reading List</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 px-2 rounded-sm text-[#444842] hover:text-[#182419] hover:bg-[#efeeeb] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {savedArticles.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <Bookmark className="w-8 h-8 text-[#c4c8c0] mx-auto opacity-65" />
              <p className="font-serif text-sm italic text-[#444842]">Your reading list is empty.</p>
            </div>
          ) : (
            <ul className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
              {savedArticles.map((article) => (
                <li
                  key={article.id}
                  className="group bg-white p-3.5 border border-[#c4c8c0] rounded-sm hover:border-[#182419] flex gap-3 relative items-start"
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-sm overflow-hidden shrink-0">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter grayscale"
                    />
                  </div>

                  <div className="space-y-1 flex-1 pr-6">
                    <span className="font-sans text-[8px] uppercase tracking-widest text-[#5c614d] block font-bold">
                      {article.category}
                    </span>
                    <h4
                      onClick={() => {
                        onSelectArticle(article.id);
                        onClose();
                      }}
                      className="font-serif text-xs font-bold text-[#182419] hover:text-[#5c614d] cursor-pointer leading-snug line-clamp-2"
                    >
                      {article.title}
                    </h4>
                  </div>

                  <button
                    onClick={(e) => onRemoveBookmark(article.id, e)}
                    className="absolute right-2.5 top-2.5 p-1 text-[#444842]/70 hover:text-red-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#c4c8c0] pt-4">
          <span className="font-sans text-[9px] text-[#444842]/70 italic leading-snug block">
            * Saved essays are stored inside browser local state databases securely.
          </span>
        </div>
      </div>
    </>
  );
}
