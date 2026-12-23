import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PageHeader, NextChapter } from '../components/PageChrome';

const CONTACT_EMAIL = 'joshuacondezcordova29@gmail.com';
const inputCls = 'w-full border-0 border-b border-[#DDD3BF] bg-transparent py-3 text-base outline-none placeholder:text-[#6B6459] focus:border-[#24407C]';
const labelCls = 'kicker kicker-ink block';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  const openMailClient = (formData) => {
    const subject = encodeURIComponent(formData.subject || 'Hello Joshua');
    const body = encodeURIComponent(`Hi Joshua,\n\n${formData.message}\n\n— ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };
    const API_URL = process.env.REACT_APP_API_URL ||
      (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : '');
    if (!API_URL) {
      setStatus('opening');
      openMailClient(formData);
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('opening');
        openMailClient(formData);
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (error) {
      console.error('Connection Error:', error);
      setStatus('opening');
      openMailClient(formData);
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div>
      <PageHeader chapter="06" eyebrow="Contact · 聯絡" title="Let’s" accent="connect"
        chips={['Kaohsiung, Taiwan', 'Equipment Engineering', 'AIoT & Automation']}>
        Based in Kaohsiung, Taiwan. Send a message below — it opens your email app addressed
        to me, ready to send. I’m especially happy to talk semiconductor equipment, AIoT
        systems, automation, and life in Taiwan.
      </PageHeader>

      <div className="grid gap-14 lg:grid-cols-[1fr_20rem]">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelCls}>Your name</label>
              <input id="name" name="name" required autoComplete="name" placeholder="Juan Dela Cruz" className={inputCls} />
            </div>
            <div>
              <label htmlFor="email" className={labelCls}>Your email</label>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputCls} />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className={labelCls}>Subject</label>
            <input id="subject" name="subject" placeholder="Hello Joshua" className={inputCls} />
          </div>
          <div>
            <label htmlFor="message" className={labelCls}>Message</label>
            <textarea id="message" name="message" required rows={6}
              placeholder="Tell me what you’re building, hiring for, or curious about…"
              className={`${inputCls} resize-y`} />
          </div>
          <button type="submit" disabled={status === 'sending'} className="btn">
            {status === 'idle' && 'Transmit Signal'}
            {status === 'sending' && 'Sending…'}
            {status === 'success' && 'Signal Delivered'}
            {status === 'opening' && 'Opening Your Email App…'}
            {status === 'error' && 'Connection Failed — Try Again'}
          </button>
          {status === 'opening' && (
            <p className="text-sm text-[#45413A]">
              Your email app should open with your message addressed to {CONTACT_EMAIL} — just
              press send there. No email app? Write to me directly at that address, or reach me
              through LinkedIn or GitHub below.
            </p>
          )}
        </form>

        <aside className="space-y-10">
          <section className="border-t-[3px] border-[#1C1A17] pt-6">
            <p className="kicker">In Taiwan · Studying &amp; Building</p>
            <h2 className="mt-3 text-2xl">What to reach out about</h2>
            <ul className="mt-4 space-y-3 text-[#45413A]">
              <li>— Semiconductor equipment, packaging, and process engineering</li>
              <li>— AIoT hardware, embedded systems, and automation projects</li>
              <li>— Mandarin practice, INTENSE Program, and life in Kaohsiung</li>
            </ul>
            <p className="mt-5 text-sm text-[#6B6459]">Kaohsiung, Taiwan · from Bacolod City, Philippines</p>
          </section>
          <section className="border-t border-[#DDD3BF] pt-6">
            <h2 className="text-2xl">Prefer a direct line?</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#45413A]">
              Email is best for anything detailed. LinkedIn and GitHub are below, along with my
              updated résumé.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="textlink mt-3 inline-block">{CONTACT_EMAIL}</a>
          </section>
        </aside>
      </div>

      <nav aria-label="Social and résumé" className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-y border-[#DDD3BF] py-6">
        {[
          ['LinkedIn', 'https://www.linkedin.com/in/joshua-cordova-445442247'],
          ['GitHub', 'https://github.com/Iooping'],
          ['Instagram', 'https://www.instagram.com/orins.juice/'],
          ['Facebook', 'https://www.facebook.com/joshua.cordova29/'],
        ].map(([name, href]) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-[.2em] hover:text-[#24407C]">
            {name} <ArrowUpRight size={14} />
          </a>
        ))}
        <Link to="/resume" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[.2em] text-[#24407C]">
          <FileText size={15} /> Check Résumé
        </Link>
      </nav>

      <p className="mt-6 text-sm text-[#6B6459]">
        Prefer email directly? <a href={`mailto:${CONTACT_EMAIL}`} className="textlink">{CONTACT_EMAIL}</a>
      </p>

      <NextChapter chapter="Back to 01 · Home" title="Restart the journey"
        text="Or grab the gated résumé — a fair trade: your details for the full document."
        to="/resume" cta="Check résumé" />
    </div>
  );
}
