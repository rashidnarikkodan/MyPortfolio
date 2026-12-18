import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-start justify-center px-6 py-24 sm:px-10 lg:px-16">
      <p className="text-xs tracking-[0.2em] text-[#3b82f6] uppercase">
        404 — Route Not Found
      </p>
      <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[#f5f6fa] sm:text-5xl">
        The requested page does not exist.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a1a7b3]">
        Use the navigation index, open the interactive terminal in the top corner,
        or return to the portfolio overview.
      </p>
      <Link
        href="/"
        className="editorial-link mt-8 text-sm font-medium text-[#f5f6fa]"
      >
        <ArrowLeft className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
