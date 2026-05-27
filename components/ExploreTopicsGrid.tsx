"use client";

import React from "react";
import { BookOpen, TrendingUp, Cpu, Clock, Coins, Briefcase, ChevronRight } from "lucide-react";
import { Topic } from "../types";

const getTopicIcon = (iconName: string) => {
  switch (iconName) {
    case "menu_book": return <BookOpen className="w-5 h-5 text-[#5c614d]" />;
    case "trending_up": return <TrendingUp className="w-5 h-5 text-[#5c614d]" />;
    case "smart_toy": return <Cpu className="w-5 h-5 text-[#5c614d]" />;
    case "timer": return <Clock className="w-4 h-4 text-[#5c614d]" />;
    case "payments": return <Coins className="w-5 h-5 text-[#5c614d]" />;
    case "work": return <Briefcase className="w-5 h-5 text-[#5c614d]" />;
    default: return <BookOpen className="w-5 h-5 text-[#5c614d]" />;
  }
};

interface ExploreTopicsGridProps {
  topics: Topic[];
  onSelectTopic: (tagValue: string) => void;
}

export default function ExploreTopicsGrid({ topics, onSelectTopic }: ExploreTopicsGridProps) {
  return (
    <div className="space-y-10 py-6">
      
      <div className="border-b border-[#c4c8c0] pb-8 text-center max-w-2xl mx-auto animate-fade-in">
        <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#5c614d] uppercase block mb-2">
          ACADEMIC CONCENTRATIONS
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#182419] tracking-tight">
          Explore the Knowledge Hub
        </h2>
        <p className="font-serif text-xs md:text-sm text-[#444842] mt-3 italic">
          Select an academic subject below to query foundational outlines, relational database mappings, and canonical briefs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <div
            key={topic.id}
            onClick={() => onSelectTopic(topic.tagValue)}
            className="group bg-white border border-[#c4c8c0] hover:border-[#182419] transition-all p-6 rounded-sm shadow-sm cursor-pointer flex flex-col justify-between hover:translate-y-[-2px] animate-fade-in"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="p-3 bg-[#f4f3f1] border border-[#c4c8c0]/60 rounded-sm">
                  {getTopicIcon(topic.iconName)}
                </div>
                <span className="font-mono text-xs text-[#5c614d] font-bold bg-[#efeeeb] px-2.5 py-1 rounded-sm">
                  {topic.articleCount} Briefs
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-[#182419] group-hover:text-[#5c614d] transition-colors">
                  {topic.name}
                </h3>
                <p className="font-sans text-xs text-[#444842] leading-relaxed">
                  {topic.description}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#efeeeb] mt-6 flex justify-between items-center text-[10px] uppercase font-sans tracking-widest font-bold text-[#182419] group-hover:text-[#5c614d] transition-colors">
              <span>View Concentration</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
