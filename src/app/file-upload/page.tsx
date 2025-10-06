"use client";
import React, { useState } from "react";
import { FileUpload } from "../../components/ui/file-upload";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { FILE } from "dns";

export default function fileUpload() {
  const [files, setFiles] = useState<File[]>([]);

  const handleFileUpload = (files: File[]) => {
    setFiles(files);
    console.log(files);
  };
  return (
    <div className="relative flex min-h-screen w-full bg-neutral-900 relative flex flex-col items-center justify-center antialiased overflow-hidden">
      {" "}
      <BackgroundRippleEffect rows={10} cols={25} cellSize={60} />
      <div className="w-full max-w-2xl mx-auto min-h-90 border border-dashed bg-white dark:bg-black border-neutral-100 dark:border-neutral-800 rounded-lg">
        <FileUpload onChange={handleFileUpload} />
      </div>
    </div>
  );
}
