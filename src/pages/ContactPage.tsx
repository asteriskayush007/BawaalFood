import React, { useState } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND } from '../data/brand';
import { HexButton, ScallopDivider } from '../components/DesiPrimitives';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Namaste ${BRAND.name}!`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Message: ${message}`,
    ].join('\n');
    window.open(
      `${BRAND.contact.whatsappUrl}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="bg-[#FFF4DF] text-[#191512]">
      {/* Banner */}
      <section className="bg-[#164B35] text-[#FFF4DF] py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
              Kuch Poochna Hai? Bindaas Bolo!
            </div>
            <h1 className="font-poster uppercase text-4xl sm:text-6xl lg:text-7xl leading-none">
              Koi Sawaal Hai?{' '}
              <span className="text-[#FFC928]">Chalo, Baat Karte Hain!</span>
            </h1>
            <p className="font-hindi text-xl sm:text-2xl text-[#FFF4DF]/90 mt-3">
              सीधा कॉल करें या व्हाट्सएप पर मैसेज भेजें — सुबह 6 से रात 11:30 बजे तक!
            </p>
          </div>
        </div>
      </section>

      <ScallopDivider topColor="#164B35" bottomColor="#FFF4DF" />

      {/* Contact Details + Map + Form */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5 flex flex-col">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={BRAND.contact.phoneHref}
                className="bg-[#FFF9EE] p-5 desi-editorial-card flex flex-col gap-3"
              >
                <div className="w-10 h-10 bg-[#D92720] text-[#FFF4DF] border-2 border-[#191512] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-xs uppercase tracking-wider text-[#164B35]">
                    Call Kitchen
                  </div>
                  <div className="font-poster text-2xl mt-0.5">
                    {BRAND.contact.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="bg-[#FFF9EE] p-5 desi-editorial-card flex flex-col gap-3">
                <div className="w-10 h-10 bg-[#FFC928] text-[#191512] border-2 border-[#191512] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-xs uppercase tracking-wider text-[#164B35]">
                    {BRAND.hours.days}
                  </div>
                  <div className="font-poster text-2xl mt-0.5">{BRAND.hours.hours}</div>
                </div>
              </div>
            </div>

            <div className="bg-[#FFF9EE] p-5 desi-editorial-card flex-1 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#164B35] text-[#FFC928] border-2 border-[#191512] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-extrabold text-xs uppercase tracking-wider text-[#D92720]">
                    Address • Lucknow
                  </div>
                  <p className="font-body font-semibold text-sm sm:text-base mt-1">
                    {BRAND.location.address}
                  </p>
                  <p className="font-body text-xs text-[#191512]/70 mt-1">
                    {BRAND.hours.note}
                  </p>
                </div>
              </div>

              <div className="border-2 border-[#191512] h-56 bg-[#F8E9CE]">
                <iframe
                  title="Bawaal Food Location — LDA Colony, Lucknow"
                  src={BRAND.location.embedMapUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={BRAND.location.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFC928] text-[#191512] border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider"
                >
                  Open Google Maps <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BRAND.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#191512] text-[#FFC928] border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Order Via WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-6 bg-[#FFF9EE] p-6 sm:p-8 border-2 border-[#191512] shadow-[8px_8px_0_#191512] flex flex-col justify-between">
            <div className="space-y-2 mb-6">
              <span className="font-hindi text-lg font-bold text-[#D92720]">
                सीधा मैसेज भेजें
              </span>
              <h2 className="font-poster uppercase text-3xl sm:text-4xl">
                Send A Direct WhatsApp Message
              </h2>
              <p className="font-body text-sm text-[#191512]/75">
                Bulk rolls/momos catering inquiry, delivery question, ya custom spice request? Direct hamare LDA Colony kitchen ko bhejein.
              </p>
            </div>

            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block font-display font-extrabold text-xs uppercase tracking-wider mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Apna naam likho..."
                  className="w-full px-4 py-3 bg-[#FFF4DF] border-2 border-[#191512] text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
                />
              </div>

              <div>
                <label className="block font-display font-extrabold text-xs uppercase tracking-wider mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 bg-[#FFF4DF] border-2 border-[#191512] text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
                />
              </div>

              <div>
                <label className="block font-display font-extrabold text-xs uppercase tracking-wider mb-1.5">
                  Message / Special Request *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Kya poochhna ya order karna hai? Bindaas likho..."
                  className="w-full px-4 py-3 bg-[#FFF4DF] border-2 border-[#191512] text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
                />
              </div>

              <HexButton type="submit" variant="red" size="lg" className="w-full">
                <Send className="w-4 h-4" />
                Send Directly Via WhatsApp
              </HexButton>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
