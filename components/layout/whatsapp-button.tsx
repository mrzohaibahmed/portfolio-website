import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { whatsappLink } from "@/lib/utils";

/** Floating WhatsApp shortcut, bottom-right on every screen size. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
