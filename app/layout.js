import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap"
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata = {
  metadataBase: new URL("https://alihassanrajpoot.com"),
  title: "Ali Hassan · Full Stack Engineer in Lahore",
  description:
    "Ali Hassan is a full-stack engineer in Lahore. He builds SaaS, fintech, CRM, ecommerce, and AI workflows with React, Next.js, Node.js, and Python.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ali Hassan · Full Stack Engineer in Lahore",
    description:
      "SaaS, fintech, CRM, ecommerce, and AI workflows. React, Next.js, Node.js, and Python.",
    url: "https://alihassanrajpoot.com",
    images: ["/ali.jpg"]
  }
};

export const viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1
};

const themeBoot = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        {children}
      </body>
    </html>
  );
}
