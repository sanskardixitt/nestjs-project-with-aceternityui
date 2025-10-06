"use client";

import React from "react";
import ReactDOM from "react-dom";
import { Image as ImageIcohow } from "lucide-react";

// Define the shape of the data this component expects
export interface PageThumbnail {
  pageNumber: number;
  thumbnailUrl: string; // This will be a data URL (e.g., 'data:image/png;base64,...')
}

interface SidebarProps {
  pages: PageThumbnail[];
  activePage: number;
  onPageSelect: (pageNumber: number) => void;
  isLoading: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  pages,
  activePage,
  onPageSelect,
  isLoading,
}) => {
  return (
    <aside className="bg-slate-900 border-r border-slate-700/50 flex flex-col w-72">
      <header className="p-4 border-b border-slate-700/50 flex-shrink-0">
        <h2 className="text-xl font-bold text-white tracking-wide">
          Document Pages
        </h2>
      </header>

      <div className="flex-grow p-4 overflow-y-auto custom-scrollbar">
        {isLoading ? (
          // Display a loading skeleton while thumbnails are being generated
          <div className="grid grid-cols-2 gap-4 animate-pulse">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-slate-700/50 aspect-[3/4] rounded-lg"
              ></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {pages.map((page) => (
              <div
                key={page.pageNumber}
                onClick={() => onPageSelect(page.pageNumber)}
                className={`
                  aspect-[3/4] rounded-lg cursor-pointer transition-all duration-200 
                  flex items-center justify-center font-mono text-slate-400
                  outline outline-1 outline-transparent
                  ${
                    activePage === page.pageNumber
                      ? "outline-blue-500 ring-2 ring-blue-500/30"
                      : "outline-slate-700/50 hover:outline-blue-500/50"
                  }
                `}
              >
                <img
                  src={page.thumbnailUrl}
                  alt={`Page ${page.pageNumber}`}
                  className="object-contain w-full h-full rounded-md bg-white"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
