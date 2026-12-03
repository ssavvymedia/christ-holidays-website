import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { branches, whatsappLink } from "@/lib/site";

const headOffice = branches.find((branch) => branch.headOffice) ?? branches[0];

// Fixed bottom bar on phones so Call / WhatsApp / Enquire stay one tap away
// after the header scrolls out of view. Hidden from the md breakpoint upwards.
export default function MobileCtaBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-navy pb-[env(safe-area-inset-bottom)] text-white shadow-[0_-6px_20px_rgba(1,38,107,0.25)] md:hidden"
    >
      <a href={headOffice.tel} className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
        </svg>
        Call
      </a>
      <a
        href={whatsappLink("Hello Christ Holidays, I would like to plan a trip.")}
        className="flex min-h-14 flex-col items-center justify-center gap-0.5 bg-[#075E54] text-xs font-semibold"
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </a>
      <Link href="/contact" className="flex min-h-14 flex-col items-center justify-center gap-0.5 bg-yellow text-xs font-bold text-navy">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 5h16v11H8l-4 4V5Z" />
        </svg>
        Enquire
      </Link>
    </nav>
  );
}
