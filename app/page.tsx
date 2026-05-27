"use client";

import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FeaturedEditorials from "../components/FeaturedEditorials";
import LibraryFeed from "../components/LibraryFeed";
import ArticleDetail from "../components/ArticleDetail";
import ExploreTopicsGrid from "../components/ExploreTopicsGrid";
import SavedArticlesPanel from "../components/SavedArticlesPanel";
import SearchModal from "../components/SearchModal";

import { articles, authors, topics } from "../data";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [tagFilter, setTagFilter] = useState<string>("");

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("educanhub_saved_ids");
        return stored ? JSON.parse(stored) : [];
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("educanhub_saved_ids", JSON.stringify(savedIds));
    }
  }, [savedIds]);

  const savedArticles = articles.filter(a => savedIds.includes(a.id));

  const handleToggleSaved = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSelectArticle = (id: string) => {
    setSelectedArticleId(id);
    setActiveTab("ArticleReader");
  };

  const handleSelectTopic = (tagValue: string) => {
    setTagFilter(tagValue);
    setActiveTab("Library");
    setSelectedArticleId(null);
  };

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    setSelectedArticleId(null);
    setTagFilter("");
    
    if (newTab === "Study Tips" || newTab === "Economics" || newTab === "AI Tools") {
      setTagFilter(newTab);
      setActiveTab("Library");
    }
  };

  const activeArticle = articles.find(a => a.id === selectedArticleId);
  const activeAuthor = activeArticle
    ? authors.find(au => au.id === activeArticle.authorId) || authors[0]
    : authors[0];

  return (
    <div className="bg-[#faf9f6] text-[#182419] min-h-screen flex flex-col font-sans">
      
      <Header
        activeTab={activeTab === "Library" && tagFilter !== "" ? tagFilter : activeTab}
        onTabChange={handleTabChange}
        openSearch={() => setSearchOpen(true)}
        savedCount={savedIds.length}
        onOpenBookmarks={() => setBookmarksOpen(true)}
      />

      <main className="flex-1 w-full max-w-[1140px] mx-auto px-6 py-6" id="home">
        {selectedArticleId !== null && activeArticle ? (
          <ArticleDetail
            article={activeArticle}
            author={activeAuthor}
            allArticles={articles}
            onSelectArticle={handleSelectArticle}
            savedIds={savedIds}
            onToggleSaved={handleToggleSaved}
            onBack={() => {
              setSelectedArticleId(null);
              if (activeTab === "ArticleReader") {
                setActiveTab("Home");
              }
            }}
          />
        ) : (
          (() => {
            switch (activeTab) {
              case "Home":
                return (
                  <FeaturedEditorials
                    featuredArticles={articles.filter(a => a.featured)}
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSaved={handleToggleSaved}
                    onTabChange={handleTabChange}
                  />
                );

              case "Library":
                return (
                  <LibraryFeed
                    articles={articles}
                    authors={authors}
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSaved={handleToggleSaved}
                    initialFilter={tagFilter}
                  />
                );

              case "Topics":
                return (
                  <ExploreTopicsGrid
                    topics={topics}
                    onSelectTopic={handleSelectTopic}
                  />
                );

              default:
                return (
                  <FeaturedEditorials
                    featuredArticles={articles.filter(a => a.featured)}
                    onSelectArticle={handleSelectArticle}
                    savedIds={savedIds}
                    onToggleSaved={handleToggleSaved}
                    onTabChange={handleTabChange}
                  />
                );
            }
          })()
        )}
      </main>

      <SavedArticlesPanel
        isOpen={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        savedArticles={savedArticles}
        onRemoveBookmark={(id, e) => handleToggleSaved(id, e)}
        onSelectArticle={handleSelectArticle}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        articles={articles}
        onSelectArticle={handleSelectArticle}
      />

      <Footer onTabChange={handleTabChange} />

    </div>
  );
}
