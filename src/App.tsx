import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./layout";
import SEO, { DEFAULT_OG_IMAGE, SITE_URL } from "./components/SEO";
import SchemaData from "./components/SchemaData";

import Home from "./pages/home";

import { useEffect } from "react";
import lenis from "./utils";
import { AnimatePresence } from "framer-motion";
import Projects from "./pages/projects";
import ChainIndustry from "./pages/chain-industry";

import InfinityExchange from "./pages/infinity-exchange";
import BingXExchange from "./pages/bingx-exchange";
import VTraders from "./pages/v-traders";
import Myosin from "./pages/myosin";
import AboutMe from "./pages/about-me";
import PuzzleCollection from "./pages/puzzle-collection";
import NotFound from "./pages/NotFound";

function App() {
  const location = useLocation();
  const { pathname } = location;

  // Social links from footer.tsx
  const socialLinks = [
    "https://www.instagram.com/brigaz_afia/#",
    "https://x.com/brightafia?s=21",
    "https://www.linkedin.com/in/bright-afia-703481178/",
    "https://www.tiktok.com/@brigaz_afia",
    "https://www.facebook.com/people/Bright-Emmanuel/100075079857314/",
    "https://t.me/brightafia",
  ];

  const getPageSEO = () => {
    const baseTitle = "Bright - Growth Marketer";
    const baseDescription =
      "Bright Emmanuel Afia is a Lagos-based creative expert in storytelling, video content, and marketing—helping brands connect and grow across Africa.";
    const baseKeywords =
      "Growth Marketer, Creative Director, Storytelling, Video Content, Marketing, Africa, Lagos, Crypto, Web3, Blockchain";

    switch (pathname) {
      case "/":
        return {
          title: baseTitle,
          description: baseDescription,
          keywords: baseKeywords,
        };
      case "/projects":
        return {
          title: `Bright | Projects`,
          description:
            "Explore the various projects and creative works by Bright Emmanuel Afia.",
          keywords:
            "Projects, Portfolio, Creative Works, Case Studies, Bright Emmanuel Afia",
        };
      case "/chain-industry":
        return {
          title: `Bright | Chain - Industry`,
          description: "Portfolio work for Chain Industry.",
          keywords: "Chain Industry, Blockchain, Portfolio, Marketing",
        };
      case "/infinity-exchange":
        return {
          title: `Bright | Infinity - Exchange`,
          description: "Portfolio work for Infinity Exchange.",
          keywords: "Infinity Exchange, Crypto Exchange, Portfolio, Marketing",
        };
      case "/puzzle-collection":
        return {
          title: `Bright | Puzzle - Collection`,
          description: "A collection of creative puzzles and designs.",
          keywords: "Puzzle Collection, Design, Creative, Art",
        };
      case "/v-traders":
        return {
          title: `Bright | V - Traders`,
          description: "Portfolio work for V-Traders.",
          keywords: "V-Traders, Trading, Portfolio, Marketing",
        };
      case "/myosin":
        return {
          title: `Bright | Myosin`,
          description: "Portfolio work for Myosin.",
          keywords: "Myosin, Portfolio, Marketing, Growth",
        };
      case "/about-me":
        return {
          title: `Bright | About - Me`,
          description:
            "Learn more about Bright Emmanuel Afia, his journey, and his expertise.",
          keywords:
            "About Me, Biography, Experience, Skills, Bright Emmanuel Afia",
        };
      case "/bingx-exchange":
        return {
          title: `Bright | BingX - Exchange`,
          description: "Portfolio work for BingX Exchange.",
          keywords: "BingX, Exchange, Crypto, Portfolio, Marketing",
        };
      default:
        // Handle routes that don't match any of the above
        const isKnownRoute = [
          "/",
          "/projects",
          "/chain-industry",
          "/infinity-exchange",
          "/puzzle-collection",
          "/v-traders",
          "/myosin",
          "/about-me",
          "/bingx-exchange",
        ].includes(pathname);

        return {
          title: isKnownRoute ? baseTitle : `${baseTitle} | Page Not Found`,
          description: isKnownRoute ? baseDescription : "Page not found.",
          keywords: baseKeywords,
          noindex: !isKnownRoute,
        };
    }
  };

  const seoData = getPageSEO();
  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  // useEffect(() => {
  //   window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  // }, [pathname]);
  useEffect(() => {
    // On route change, scroll to top smoothly
    lenis.scrollTo(0, {
      offset: 0,
      immediate: false,
    });
  }, [location.pathname]);
  return (
    <AnimatePresence mode="wait">
      <SEO
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        canonical={canonicalUrl}
        ogUrl={canonicalUrl}
        noindex={seoData.noindex}
      />
      <SchemaData
        type="Person"
        data={{
          name: "Bright Emmanuel Afia",
          url: SITE_URL,
          image: DEFAULT_OG_IMAGE,
          jobTitle: "Growth Marketer & Creative Director",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lagos",
            addressCountry: "Nigeria",
          },
          sameAs: socialLinks,
        }}
      />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/chain-industry" element={<ChainIndustry />} />
          <Route path="/puzzle-collection" element={<PuzzleCollection />} />
          <Route path="/infinity-exchange" element={<InfinityExchange />} />
          <Route path="/bingx-exchange" element={<BingXExchange />} />
          <Route path="/v-traders" element={<VTraders />} />
          <Route path="/myosin" element={<Myosin />} />
          <Route path="/about-me" element={<AboutMe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </AnimatePresence>
  );
}

export default App;
