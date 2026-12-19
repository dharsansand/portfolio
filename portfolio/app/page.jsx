import Banner from "./banner";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Services from "./Services";
import Contact from "./Contact";
import ScrollToTop from "./components/ScrollToTop";

export const metadata = {
  metadataBase: new URL("https://dharsanportfolio.vercel.app"),
  title: "Dharsan S | Full Stack Developer & Engineering Portfolio",
  description:
    "Official portfolio of Dharsan S, a Full Stack MERN Developer specializing in enterprise ERP/CRM web applications and scalable software solutions.",
  keywords: [
    "Full Stack Developer",
    "Full Stack Development",
    "Full Stack Web Developer",
    "MERN Stack Portfolio",
    "Dharsan Portfolio",
    "Web Application Architecture",
    "Hire Full Stack Developer",
    "DharsanPortfolio",
    "Dharsan S Portfolio",
    "Dharsan S",
    "Dharsan S Full Stack Developer",
    "Dharsan S MERN Developer",
    "Dharsan S Web Developer",
    "Dharsan S Software Engineer",
    "Dharsan S Engineering Portfolio",
    "Dharsan S Enterprise Solutions",
    "Dharsan S ERP Developer",
    "Dharsan S CRM Developer",
    "Dharsan S Scalable Web Systems",
    "Dharsan S Web Application Development",
    "Dharsan S Software Solutions",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://dharsanportfolio.vercel.app/",
  },
  openGraph: {
    title: "Dharsan S | Full Stack Developer & Engineering Portfolio",
    description:
      "Showcasing full stack projects, enterprise solutions, and high-performance web systems built by Dharsan S.",
    url: "https://dharsanportfolio.vercel.app/",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      <ScrollToTop />
    </>
  );
}
