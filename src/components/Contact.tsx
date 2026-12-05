import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Phone, MapPin } from 'lucide-react';
import { SITE_CONTENT } from '../content';
import { Reveal } from './Reveal';
import { DarkSectionHeader } from './DarkSectionHeader';

const UpRightArrowIcon: React.FC = () => (
  <svg
    viewBox="0 0 16 16"
    width="13"
    height="13"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export const Contact: React.FC = () => {
  const { contact } = SITE_CONTENT;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#111214] text-[#F2EFE8] py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <DarkSectionHeader
            id="contact-heading"
            heading={contact.heading}
            subtitle={contact.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 border border-[#3A3B3E] rounded-none p-7 sm:p-12">
            {/* Primary Email + Copy Action */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:flex-wrap">
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-[18px] sm:text-2xl lg:text-[28px] font-bold tracking-[-0.5px] text-[#F2EFE8] border-b border-[#3A3B3E] pb-1 hover:border-[#E5483D] hover:text-[#E5483D] transition-colors duration-200 break-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D]"
              >
                {contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[44px] w-fit items-center gap-2 border border-[#3A3B3E] rounded-none bg-transparent px-4 py-2 font-mono text-[12px] uppercase tracking-[1px] text-[#F2EFE8] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#E5483D] hover:bg-[#2A1514] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E5483D]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#A8A29A]" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Channels: WhatsApp, Call, Location */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#E5483D] rounded-none bg-transparent px-4 py-2.5 text-[13px] font-bold text-[#F2EFE8] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2A1514] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D]"
              >
                <MessageCircle className="h-4 w-4 text-[#E5483D]" aria-hidden="true" />
                <span>WhatsApp ({contact.whatsappDisplay})</span>
              </a>

              <a
                href={contact.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#3A3B3E] rounded-none bg-transparent px-4 py-2.5 text-[13px] font-medium text-[#F2EFE8] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#E5483D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5483D]"
              >
                <Phone className="h-4 w-4 text-[#A8A29A]" aria-hidden="true" />
                <span>Call {contact.phoneDisplay}</span>
              </a>

              <span className="inline-flex min-h-[44px] items-center gap-2 px-3 font-mono text-[12px] text-[#A8A29A]">
                <MapPin className="h-4 w-4 text-[#E5483D]" aria-hidden="true" />
                <span>{contact.location}</span>
              </span>
            </div>

            {/* Social Text Links */}
            <div className="mt-10 pt-7 border-t border-[#3A3B3E] flex flex-wrap items-center gap-x-8 gap-y-3">
              {contact.socials.map((social) =>
                social.url ? (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[14px] text-[#F2EFE8] hover:text-[#E5483D] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5483D]"
                  >
                    <span className="font-medium">{social.label}</span>
                    <span className="text-[#A8A29A] group-hover:text-[#E5483D]">
                      ({social.handle})
                    </span>
                    <span className="text-[#E5483D]">
                      <UpRightArrowIcon />
                    </span>
                  </a>
                ) : (
                  <span
                    key={social.label}
                    className="inline-flex items-center gap-1.5 text-[14px] text-[#A8A29A]"
                  >
                    <span className="font-medium">{social.label}</span>
                    <span className="font-mono text-[11px]">({social.handle})</span>
                  </span>
                )
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
