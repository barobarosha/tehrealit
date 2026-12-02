import { useEffect } from 'react';
import { X, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { siteData } from '../data/content';

type Props = {
  open: boolean;
  onClose: () => void;
};

// Всплывающее окно «Связаться с нами»: телефоны и почта берутся из siteData.company
export default function ContactModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const { phones, email, hours } = siteData.company;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Связаться с нами"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      <div
        className="relative bg-white rounded-lg max-w-md w-full p-6 lg:p-8 shadow-2xl animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-3 right-3 p-2 rounded-full hover:bg-[hsl(var(--muted))] transition-colors"
        >
          <X size={20} />
        </button>

        <h3 className="font-heading font-bold text-2xl mb-1 text-center">Связаться с нами</h3>
        <p className="text-sm text-[hsl(var(--muted-foreground))] text-center mb-6">
          Позвоните или напишите — ответим в течение рабочего дня
        </p>

        <div className="space-y-3">
          <a
            href={phones[0].link}
            className="flex items-center gap-4 border border-[hsl(var(--border))] rounded-lg p-4 hover:border-[hsl(var(--tr-accent))] transition-colors group"
          >
            <div className="w-11 h-11 bg-[hsl(var(--tr-accent))]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[hsl(var(--tr-accent))] transition-colors">
              <Phone size={20} className="text-[hsl(var(--tr-gray))] group-hover:text-[hsl(var(--tr-dark))] transition-colors" />
            </div>
            <div>
              <div className="font-semibold">{phones[0].number}</div>
              <div className="text-xs text-[hsl(var(--muted-foreground))]">основной телефон</div>
            </div>
          </a>

          <a
            href={phones[1].link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border border-[hsl(var(--border))] rounded-lg p-4 hover:border-[hsl(var(--tr-accent))] transition-colors group"
          >
            <div className="w-11 h-11 bg-[hsl(var(--tr-accent))]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[hsl(var(--tr-accent))] transition-colors">
              <MessageCircle size={20} className="text-[hsl(var(--tr-gray))] group-hover:text-[hsl(var(--tr-dark))] transition-colors" />
            </div>
            <div>
              <div className="font-semibold">{phones[1].number}</div>
              <div className="text-xs text-[hsl(var(--muted-foreground))]">WhatsApp</div>
            </div>
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center gap-4 border border-[hsl(var(--border))] rounded-lg p-4 hover:border-[hsl(var(--tr-accent))] transition-colors group"
          >
            <div className="w-11 h-11 bg-[hsl(var(--tr-accent))]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[hsl(var(--tr-accent))] transition-colors">
              <Mail size={20} className="text-[hsl(var(--tr-gray))] group-hover:text-[hsl(var(--tr-dark))] transition-colors" />
            </div>
            <div>
              <div className="font-semibold">{email}</div>
              <div className="text-xs text-[hsl(var(--muted-foreground))]">электронная почта</div>
            </div>
          </a>
        </div>

        <div className="mt-5 pt-4 border-t border-[hsl(var(--border))] flex items-center justify-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
          <Clock size={12} /> {hours}
        </div>
      </div>
    </div>
  );
}