import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_INFO } from '../data/siteData';

const MobileQuickBar = () => {
  const { pathname } = useLocation();
  const onContact = pathname === '/contact';
  const waHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello TAXPERTS, I would like to schedule a consultation.'
  )}`;

  return (
    <nav
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-[45] border-t border-[#e6ad78]/30 backdrop-blur-md text-[var(--paper)]"
      style={{
        backgroundColor: 'rgba(6, 18, 32, 0.94)',
        paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(0.75rem, env(safe-area-inset-left))',
        paddingRight: 'max(0.75rem, env(safe-area-inset-right))',
      }}
    >
      <div
        className={`pt-2 grid gap-2 ${
          onContact ? 'grid-cols-2' : 'grid-cols-[1fr_1fr_1.15fr]'
        }`}
      >
        <a
          href={CONTACT_INFO.phones[0].href}
          className="min-h-[44px] rounded-full border border-white/15 bg-white/[0.06] inline-flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--paper)] active:scale-[0.98] transition-transform"
        >
          <Phone size={15} className="text-[var(--copper-soft)] shrink-0" />
          Call
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] rounded-full border border-[#34d399]/35 bg-[#064e3b]/55 inline-flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#d1fae5] active:scale-[0.98] transition-transform"
        >
          <MessageCircle size={15} className="text-[#34d399] shrink-0" />
          WhatsApp
        </a>
        {!onContact && (
          <Link
            to="/contact"
            className="tx-btn-copper !min-h-[44px] !py-2 !px-3 !text-[11px] !tracking-[0.08em]"
          >
            <Calendar size={14} className="shrink-0" />
            Book
          </Link>
        )}
      </div>
    </nav>
  );
};

export default MobileQuickBar;
