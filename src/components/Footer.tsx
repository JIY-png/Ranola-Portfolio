import { PORTFOLIO_INFO } from "@/data/portfolio";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060a13] py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-12">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} {PORTFOLIO_INFO.name}. All rights
          reserved.
        </p>
        <SocialLinks variant="dark" />
      </div>
    </footer>
  );
}
