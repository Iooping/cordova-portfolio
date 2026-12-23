import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, FileText, Factory, Cpu, Languages, MapPin } from 'lucide-react';
import { AmbientBackground, PageHeader, NextChapter } from '../components/PageChrome';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  const CONTACT_EMAIL = 'joshuacondezcordova29@gmail.com';

  const openMailClient = (formData) => {
    const subject = encodeURIComponent(formData.subject || 'Hello Joshua');
    const body = encodeURIComponent(
      `Hi Joshua,\n\n${formData.message}\n\n— ${formData.name} (${formData.email})`
    );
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

    // If a contact-server API is configured, try it first.
    // Otherwise (the current production setup), open the visitor's
    // email app addressed to Joshua with everything pre-filled.
    const API_URL =
      process.env.REACT_APP_API_URL ||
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
        // API failed — fall back to the visitor's email app so the
        // message is never lost.
        setStatus('opening');
        openMailClient(formData);
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (error) {
      console.error("Connection Error:", error);
      setStatus('opening');
      openMailClient(formData);
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div className="relative overflow-hidden py-4 md:py-6">
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-1 md:px-2">
        <PageHeader
          chapter="Chapter 06"
          eyebrow="Contact // 聯絡"
          title="Let’s"
          accent="connect"
          chips={['Kaohsiung, Taiwan', 'Equipment Engineering', 'AIoT & Automation']}
        >
          Based in Kaohsiung, Taiwan. Send a message below — it opens your email app addressed
          to me, ready to send. I’m especially happy to talk semiconductor equipment, AIoT
          systems, automation, and life in Taiwan.
        </PageHeader>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
        {/* Contact Form */}
        <motion.form 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.2, duration: 0.5 }}
          onSubmit={handleSubmit} 
          className="glass p-8 md:p-10 rounded-[2.5rem] border-[#E3DCCE] shadow-2xl space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input name="name" type="text" aria-label="Your name" placeholder="Designation / Name" required className="w-full bg-[#FAF7F2]/80 border border-[#E3DCCE] p-5 rounded-2xl focus:border-[#24407C] outline-none transition-all text-sm font-mono text-[#1C1A17]" />
            <input name="email" type="email" aria-label="Your email" placeholder="Return Address (Email)" required className="w-full bg-[#FAF7F2]/80 border border-[#E3DCCE] p-5 rounded-2xl focus:border-[#24407C] outline-none transition-all text-sm font-mono text-[#1C1A17]" />
          </div>
          <input name="subject" type="text" aria-label="Subject" placeholder="Transmission Subject" required className="w-full bg-[#FAF7F2]/80 border border-[#E3DCCE] p-5 rounded-2xl focus:border-[#24407C] outline-none transition-all text-sm font-mono text-[#1C1A17]" />
          <textarea name="message" rows="6" aria-label="Message" placeholder="Initialize message sequence here..." required className="w-full bg-[#FAF7F2]/80 border border-[#E3DCCE] p-5 rounded-2xl focus:border-[#24407C] outline-none transition-all text-sm font-mono text-[#1C1A17] resize-none"></textarea>

          <button 
            type="submit" 
            disabled={status === 'sending'}
            className={`w-full py-5 rounded-2xl font-semibold uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all mt-4 ${
              status === 'success' ? 'bg-green-500 text-[#FAF7F2]' : 
              status === 'error' ? 'bg-red-600 text-[#1C1A17]' :
              'bg-[#24407C] text-[#FAF7F2] hover:bg-[#1C1A17] hover:shadow-sm'
            }`}
          >
            {status === 'idle' && <><Send size={18} /> Transmit Signal</>}
            {status === 'sending' && <span className="animate-pulse">Broadcasting...</span>}
            {status === 'success' && <><CheckCircle size={18} /> Signal Delivered</>}
            {status === 'opening' && <><CheckCircle size={18} /> Opening Your Email App…</>}
            {status === 'error' && <><AlertCircle size={18} /> Connection Failed — Try Again</>}
          </button>

          {status === 'opening' && (
            <p role="status" className="text-center text-xs font-mono text-[#6B6459]">
              Your email app should open with your message addressed to {CONTACT_EMAIL} —
              just press send there. No email app? Write to me directly at that address, or
              reach me through LinkedIn or GitHub below.
            </p>
          )}
        </motion.form>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-[#24407C]/25 bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#EDE6D8] p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-green-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                In Taiwan · Studying & Building
              </span>
              <h2 className="mt-4 text-xl font-semibold text-[#1C1A17]">What to reach out about</h2>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#45413A]">
                <li className="flex items-start gap-3">
                  <Factory size={16} className="mt-0.5 shrink-0 text-[#24407C]" />
                  Semiconductor equipment, packaging, and process engineering
                </li>
                <li className="flex items-start gap-3">
                  <Cpu size={16} className="mt-0.5 shrink-0 text-[#24407C]" />
                  AIoT hardware, embedded systems, and automation projects
                </li>
                <li className="flex items-start gap-3">
                  <Languages size={16} className="mt-0.5 shrink-0 text-[#24407C]" />
                  Mandarin practice, INTENSE Program, and life in Kaohsiung
                </li>
              </ul>
              <p className="mt-5 flex items-center gap-2 border-t border-[#E3DCCE] pt-4 text-sm text-[#6B6459]">
                <MapPin size={15} className="text-[#24407C]" /> Kaohsiung, Taiwan — originally
                Bacolod City, Philippines
              </p>
            </div>

            <div className="glass rounded-[2rem] border-[#E3DCCE] p-7">
              <h2 className="text-lg font-semibold text-[#1C1A17]">Prefer a direct line?</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6459]">
                Email is best for anything detailed. LinkedIn and GitHub are below, along with
                my updated resume.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-4 inline-block break-all rounded-xl bg-[#24407C] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF7F2] transition-all hover:bg-[#1C1A17]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.aside>
        </div>

        {/* Action Buttons (Socials & Resume) */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5 }}
          className="mb-6 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/joshua-cordova-445442247" target="_blank" rel="noopener noreferrer" 
            className="glass flex items-center justify-center gap-3 px-6 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest text-[#45413A] hover:text-[#24407C] hover:border-[#24407C]/30 hover:bg-[#24407C]/5 transition-all shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            LinkedIn
          </a>
          
          {/* GitHub */}
          <a href="https://github.com/Iooping" target="_blank" rel="noopener noreferrer"
            className="glass flex items-center justify-center gap-3 px-6 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest text-[#45413A] hover:text-[#24407C] hover:border-[#24407C]/30 hover:bg-[#24407C]/5 transition-all shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            GitHub
          </a>

          {/* Instagram */}
          <a href="https://www.instagram.com/orins.juice/" target="_blank" rel="noopener noreferrer" 
            className="glass flex items-center justify-center gap-3 px-6 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest text-[#45413A] hover:text-[#24407C] hover:border-[#24407C]/30 hover:bg-[#24407C]/5 transition-all shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            Instagram
          </a>

          {/* Facebook */}
          <a href="https://www.facebook.com/joshua.cordova29/" target="_blank" rel="noopener noreferrer"
            className="glass flex items-center justify-center gap-3 px-6 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest text-[#45413A] hover:text-[#24407C] hover:border-[#24407C]/30 hover:bg-[#24407C]/5 transition-all shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            Facebook
          </a>

          {/* Download Resume Button */}
          <a href="/resume" 
            className="bg-[#24407C] text-[#FAF7F2] flex items-center justify-center gap-3 px-6 py-5 rounded-2xl text-xs font-semibold uppercase tracking-widest hover:bg-[#1C1A17] transition-all shadow-lg shadow-[#1C1A17]/10 hover:-translate-y-1">
            <FileText size={18} /> Check Resume
          </a>
        </motion.div>

        <p className="mb-8 text-center text-xs font-mono text-[#6B6459]">
          Prefer email directly?{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[#35579E] underline decoration-[#24407C]/40 underline-offset-4 hover:text-[#1C1A17]"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <NextChapter chapter="Back to 01 · Home" title="Restart the journey"
          text="Or grab the gated resume — a fair trade: your details for the full document."
          to="/resume" cta="Check resume" />
      </div>
    </div>
  );
}