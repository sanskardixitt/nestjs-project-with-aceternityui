// "use client";

// import React from "react";
// import { useState, useEffect } from "react";
// import { Sidebar, PageThumbnail } from "../../components/"; // Adjust path if needed

// // We need to import the pdf.js library
// import * as pdfjsLib from "pdfjs-dist";

// // This line is required for pdf.js to work correctly in a web environment.
// // It tells the library where to find its 'worker' file, which handles heavy processing.
// pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

// // --- The Main Dashboard Page Component ---

// export default function DashboardPage() {
//   // State to hold the generated thumbnail data for the sidebar
//   const [pageThumbnails, setPageThumbnails] = useState<PageThumbnail[]>([]);

//   // State to track the currently selected page
//   const [activePage, setActivePage] = useState<number>(1);

//   // State to show a loading indicator while thumbnails are being created
//   const [isLoadingThumbnails, setIsLoadingThumbnails] = useState<boolean>(true);

//   // This `useEffect` hook runs once when the component first loads.
//   // Its job is to fetch the PDF and generate all the thumbnails.
//   useEffect(() => {
//     const generateThumbnails = async () => {
//       try {
//         // 1. Define the path to your PDF in the /public folder
//         const pdfUrl = "/sample.pdf";

//         // 2. Load the PDF document using pdf.js
//         const pdf = await pdfjsLib.getDocument(pdfUrl).promise;
//         const thumbnails: PageThumbnail[] = [];

//         // 3. Loop through each page of the PDF
//         for (let i = 1; i <= pdf.numPages; i++) {
//           const page = await pdf.getPage(i);
//           // Use a smaller scale for faster rendering and smaller thumbnail size
//           const viewport = page.getViewport({ scale: 0.5 });

//           // 4. Create a temporary canvas to draw the page onto
//           const canvas = document.createElement("canvas");
//           const context = canvas.getContext("2d");
//           canvas.height = viewport.height;
//           canvas.width = viewport.width;

//           if (context) {
//             // 5. Render the PDF page onto the canvas
//             await page.render({ canvasContext: context, viewport: viewport })
//               .promise;

//             // 6. Convert the canvas drawing into a Data URL (an image string)
//             thumbnails.push({
//               pageNumber: i,
//               thumbnailUrl: canvas.toDataURL("image/png"),
//             });
//           }
//         }

//         // 7. Update our state with the generated thumbnails
//         setPageThumbnails(thumbnails);
//       } catch (error) {
//         console.error("Failed to load or process PDF:", error);
//       } finally {
//         // 8. Turn off the loading indicator
//         setIsLoadingThumbnails(false);
//       }
//     };

//     generateThumbnails();
//   }, []); // The empty array [] ensures this effect runs only once.

//   return (
//     <div className="bg-slate-950 text-gray-300 font-sans antialiased h-screen w-screen flex overflow-hidden">
//       <Sidebar
//         pages={pageThumbnails}
//         activePage={activePage}
//         onPageSelect={setActivePage}
//         isLoading={isLoadingThumbnails}
//       />

//       {/* Main content area where PDF viewers will go */}
//       <main className="flex-grow p-6 flex flex-col items-center justify-center">
//         <h1 className="text-3xl text-white font-bold mb-4">PDF Viewer Area</h1>
//         <p className="text-lg">
//           Displaying content for Page:{" "}
//           <span className="font-mono text-xl text-blue-400">{activePage}</span>
//         </p>
//         <p className="mt-2 text-slate-400">
//           (The two PDF view components will be added here)
//         </p>
//       </main>
//     </div>
//   );
// }
