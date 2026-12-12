"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "photoswipe/dist/photoswipe.css";
import "aos/dist/aos.css";
import "react-pro-sidebar/dist/css/styles.css";
import dynamic from "next/dynamic";
import { Analytics } from "@vercel/analytics/react";

const AnimatedCursor = dynamic(() => import("react-animated-cursor"), {
  ssr: false,
});

import "../public/assets/scss/main.scss";
const ScrollToTop = dynamic(() => import("../components/ScrollToTop"), {
  ssr: false,
});

function hasFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export default function RootLayout({ children }) {
  const [showCursor, setShowCursor] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1200,
    });

    setMounted(true);
    setShowCursor(hasFinePointer());

    const mediaQuery = window.matchMedia("(pointer: fine)");
    const onPointerChange = (event) => setShowCursor(event.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", onPointerChange);
      return () => mediaQuery.removeEventListener("change", onPointerChange);
    }

    mediaQuery.addListener(onPointerChange);
    return () => mediaQuery.removeListener(onPointerChange);
  }, []);

  return (
    <html suppressHydrationWarning={true} className="html" lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        {children}
        {showCursor && (
          <AnimatedCursor
            innerSize={8}
            outerSize={44}
            color="0, 107, 93"
            outerAlpha={0.3}
            innerScale={0.7}
            outerScale={1.2}
          />
        )}
        {mounted && <ScrollToTop />} <Analytics />
      </body>
    </html>
  );
}
