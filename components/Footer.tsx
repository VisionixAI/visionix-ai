import Link from "next/link";
import {
  AUTHOR_NAME,
  AUTHOR_URL,
  PRODUCT_REPO,
  SITE_NAME,
  SITE_REPO,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[#a3a39e] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {SITE_NAME} is a college project by{" "}
          <a
            href={AUTHOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f2f2f0] underline decoration-white/25 underline-offset-4"
          >
            {AUTHOR_NAME}
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/docs" className="hover:text-[#f2f2f0]">
            Docs
          </Link>
          <a
            href={PRODUCT_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f2f2f0]"
          >
            CLI repo
          </a>
          <a
            href={SITE_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f2f2f0]"
          >
            Site repo
          </a>
        </div>
      </div>
    </footer>
  );
}
