import type { Metadata } from "next";
import { Poppins, Ubuntu } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jay Ralph T. Rañola | BSIT Student & Developer Portfolio",
  description:
    "Personal portfolio of Jay Ralph T. Rañola — Bachelor of Science in Information Technology student, full-stack web developer, and problem solver.",
  keywords: [
    "Jay Ralph Rañola",
    "BSIT Portfolio",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "Web Developer",
  ],
  openGraph: {
    title: "Jay Ralph T. Rañola | Developer Portfolio",
    description:
      "Explore projects, course deliverables, and software solutions built by Jay Ralph T. Rañola.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${ubuntu.variable}`}
    >
      <body
        suppressHydrationWarning
        className="antialiased selection:bg-[#1974d2] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
