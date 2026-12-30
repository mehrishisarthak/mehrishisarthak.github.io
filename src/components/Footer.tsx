import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolio';

interface FooterProps {
  onOpenPaperTrail: () => void;
}

export function Footer({ onOpenPaperTrail }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#050507] border-t border-white/[0.08] pt-24 sm:pt-32 pb-12 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-white/[0.08]">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs tracking-[0.14em] text-[#E09F5A]">
              05. Direct Line
            </p>
            <h2
              id="contact-heading"
              className="font-display font-bold text-[#F4F4F0] text-[clamp(2.1rem,3.9vw,3.6rem)] leading-[1.05] tracking-[-0.03em] max-w-2xl"
            >
              Building something ambitious?
              <br />
              <span className="text-[#8E929B]">Let&apos;s build.</span>
            </h2>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${CONTACT_LINKS.email}`}
                className="inline-flex items-center gap-2 font-display text-lg sm:text-xl font-bold text-[#F4F4F0] border-b border-[#E09F5A]/80 pb-1 hover:text-[#E09F5A] transition-colors"
              >
                <span>{CONTACT_LINKS.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/[0.12] font-mono text-[11px] text-[#8E929B] hover:text-[#F4F4F0] hover:border-white/25 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#E09F5A]" aria-hidden="true" />
                    <span className="text-[#E09F5A]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end gap-5">
            <ul className="space-y-3.5 text-[14px]">
              <li>
                <a
                  href={CONTACT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-2 border-b border-white/[0.08] text-[#C8CBD2] hover:text-[#F4F4F0] transition-colors"
                >
                  <span className="font-mono text-xs tracking-wide text-[#8E929B]">GitHub</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span>{CONTACT_LINKS.githubHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E09F5A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-2 border-b border-white/[0.08] text-[#C8CBD2] hover:text-[#F4F4F0] transition-colors"
                >
                  <span className="font-mono text-xs tracking-wide text-[#8E929B]">LinkedIn</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span>sarthak-mehrishi</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E09F5A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-2 border-b border-white/[0.08] text-[#C8CBD2] hover:text-[#F4F4F0] transition-colors"
                >
                  <span className="font-mono text-xs tracking-wide text-[#8E929B]">Instagram</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span>{CONTACT_LINKS.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E09F5A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPaperTrail}
                  className="group w-full flex items-center justify-between py-2 border-b border-white/[0.08] text-[#8E929B] hover:text-[#F4F4F0] transition-colors cursor-pointer"
                >
                  <span className="font-mono text-xs tracking-wide">Paper Trail (CV)</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono">
                    <span>Hardware &amp; Product PDFs</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-[11px] text-[#8E929B]">
          <span>© 2026 Sarthak Mehrishi</span>
          <span>NIT Agartala · Hardware Systems · Product &amp; Cinema</span>
        </div>
      </div>
    </footer>
  );
}
