import { HugeiconsIcon } from "@hugeicons/react";
import { AiMail01Icon } from "@hugeicons/core-free-icons";

/**
 * Shared blackish-transparent contact callout card rendered in left route sidebars.
 */
export default function SidebarHelpCard({
  description = "Speak directly with a Bytes Encrypt security engineer.",
  titleClassName = "font-display text-lg font-bold leading-snug",
}) {
  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#0D0F14]/80 via-[#12151B]/75 to-[#14171F]/85 backdrop-blur-md border border-black/15 p-7 text-center text-white shadow-[0_18px_45px_-15px_rgba(0,0,0,0.28)]">
      <p className={titleClassName}>
        If You Need Any Help
        <br />
        Contact Us
      </p>
      <p className="mt-2 text-xs text-slate-200">{description}</p>
      <a
        href="mailto:contact@bytesencrypt.com"
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F6FE5] hover:bg-[#1A5FCB] px-4 py-2.5 text-xs sm:text-[13px] font-medium text-white transition-colors w-full"
      >
        <HugeiconsIcon icon={AiMail01Icon} size={15} strokeWidth={1.75} />
        <span>contact@bytesencrypt.com</span>
      </a>
    </div>
  );
}
