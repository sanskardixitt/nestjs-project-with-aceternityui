"use client";

import React, { JSX, useState, useRef, useEffect } from "react";
import { Home, MessageCircle, User } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { SparklesCore } from "../components/ui/sparkles";
import { StickyScroll } from "../components/ui/sticky-scroll-reveal";
import { FloatingNav } from "../components/ui/floating-navbar";

export default function MainPageLayout(): JSX.Element {
  const navItems = [
    {
      name: "Home",
      link: "/",
      icon: <Home className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "About",
      link: "/about",
      icon: <User className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Contact",
      link: "/contact",
      icon: (
        <MessageCircle className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
  ];

  const content = [
    {
      title: "Instant OCR & Translation",
      description:
        "Snap a photo of any document, sign, or menu. Our advanced OCR technology instantly digitizes the text and translates it into your desired language with incredible accuracy.",
      content: (
        <div className="flex h-full w-full items-center justify-center text-white">
          <img
            src="/ocr.png"
            alt="OCR translation demo"
            className="h-full w-full object-cover"
          />
        </div>
      ),
    },
    {
      title: "Global Language Support",
      description:
        "Break down language barriers with support for over 100 languages. From widely spoken languages to regional dialects, communicate and understand text from anywhere on the globe.",
      content: (
        <div className="flex h-full w-full items-center justify-center text-white">
          <img
            src="/globalLang.png"
            alt="Multiple languages concept"
            className="h-full w-full object-cover"
          />
        </div>
      ),
    },
    {
      title: "AI-Powered Summaries",
      description:
        "Don't have time to read long documents? Let our AI do the work. Get concise, accurate summaries of your scanned text in seconds, highlighting the key points and saving you valuable time.",
      content: (
        <div className="flex h-full w-full items-center justify-center text-white">
          <img
            src="/AIbot.png"
            alt="AI summarization of text"
            className="h-full w-full object-cover"
          />
        </div>
      ),
    },
  ];

  return (
    <div className="relative bg-black w-full">
      <FloatingNav
        navItems={navItems}
        className="flex max-w-fit fixed top-10 inset-x-0 mx-auto border border-white/20 rounded-full bg-black/80 shadow-lg z-[5000] px-8 py-2 items-center justify-center space-x-4 backdrop-blur-sm"
      />

      <div className="h-[40rem] w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md">
        <h1 className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-white relative z-20">
          Nexora
        </h1>
        <div className="w-[40rem] h-40 relative">
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[5px] w-3/4 blur-sm" />
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[6px] w-1/4 blur-sm" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

          <SparklesCore
            background="transparent"
            minSize={0.3}
            maxSize={0.8}
            particleDensity={1000}
            className="w-full h-full"
            particleColor="#FFFFFF"
          />

          <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
        </div>
      </div>

      <div className="p-10">
        <StickyScroll content={content} />
      </div>

      <footer className="w-full border-t border-slate-800 py-8 text-center text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Nexora. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-sm hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-sm hover:text-white transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-sm hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
