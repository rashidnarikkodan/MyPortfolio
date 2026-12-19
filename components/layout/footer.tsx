import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="no-print relative z-10 w-full px-6 py-10 sm:px-10 lg:px-14 xl:px-20">
      <div className="flex items-center justify-center border-t border-white/[0.08] pt-8 text-center text-sm text-[#8b92a1]">
        <span>© 2026 {siteConfig.name}</span>
      </div>
    </footer>
  );
}
