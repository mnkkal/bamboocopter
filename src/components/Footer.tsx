'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Send, Check, ShieldCheck, ArrowUp, Lock, FileCheck2 } from 'lucide-react';
import { sounds } from '../utils/soundEffects';
import { ScrollReveal } from './common/ScrollReveal';
import { submitEnquiryAction } from '@/app/actions/enquiries';

export const Footer: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  
  // Quick contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactInterest, setContactInterest] = useState('Pramaan 10 (Heavy-Lift 10kg)');
  const [contactMessage, setContactMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [contactRef, setContactRef] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    sounds.playLock();
    setSubscribed(true);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactPhone) return;
    setSubmitting(true);

    try {
      const res = await submitEnquiryAction({
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        product_name: contactInterest,
        message: contactMessage,
      });

      if (res.success && res.reference_no) {
        sounds.playSuccess();
        setContactRef(res.reference_no);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    sounds.playBlip(900, 0.05);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-slate-50 dark:bg-[#000000] border-t border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
      {/* Contact & Consultation Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 border-b border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Telemetry Coordinates */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="fade-up" duration={0.65}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 font-bold mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                <span>AEROSPACE MISSION DISPATCH</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
                COMMENCE YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
                  DRONE DEPLOYMENT
                </span>
              </h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 font-sub leading-relaxed">
                Whether you need industrial tactical drones, DGCA certified pilot training, or a complete Drone Lab setup at your institution, our aerospace engineering team is ready to assist.
              </p>

              <div className="mt-8 space-y-4 font-mono text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Headquarters: Gujarat & Pan-India Training Hubs</span>
                </div>
                <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <Mail className="w-4 h-4 text-cyan-700 dark:text-cyan-400 shrink-0" />
                  <span>Dispatch: info@bamboocopter.in</span>
                </div>
                <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                  <Phone className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>Hotline: +91 99090 12345 // Telemetry Desk</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="fade-left" delay={0.15} duration={0.65}>
              <div className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl relative">
                {!contactRef ? (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono text-slate-600 dark:text-slate-400 uppercase mb-1 font-semibold">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Maj. Rajesh Verma / Prof. Gupta"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-slate-600 dark:text-slate-400 uppercase mb-1 font-semibold">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="rajesh@defence.gov.in"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono text-slate-600 dark:text-slate-400 uppercase mb-1 font-semibold">Contact Phone *</label>
                        <input
                          type="tel"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+91 98200 00000"
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-slate-600 dark:text-slate-400 uppercase mb-1 font-semibold">Area of Interest *</label>
                        <select
                          value={contactInterest}
                          onChange={(e) => setContactInterest(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="Pramaan 10 (Heavy-Lift 10kg)">Tactical FPV Drones (Vernik / Pramaan)</option>
                          <option value="Turnkey Drone Lab Setup">University Drone Lab Setup</option>
                          <option value="Wings of India Pilot Certification">Wings of India Pilot Certification</option>
                          <option value="Devika STEM Kit">STEM Masterweek / Devika Kit</option>
                          <option value="Custom OEM Defense Airframe">Custom Industrial Payload</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-600 dark:text-slate-400 uppercase mb-1 font-semibold">Mission Requirements / Notes</label>
                      <textarea
                        rows={3}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Specify required payload weight, flight range, or university student batch size..."
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? (
                        <span>Transmitting Requirements...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Aerospace Request</span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center justify-center">
                      <FileCheck2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">Inquiry Persisted & Dispatched</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-sub max-w-sm mx-auto mt-1">
                        An aerospace mission specialist has received your requirements with official reference code:
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono font-bold text-amber-600 dark:text-amber-400 text-sm max-w-xs mx-auto">
                      {contactRef}
                    </div>
                    <button
                      onClick={() => {
                        setContactRef(null);
                        setContactName('');
                        setContactEmail('');
                        setContactPhone('');
                        setContactMessage('');
                      }}
                      className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 underline font-mono"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="inline-block bg-black px-4 py-2.5 rounded-2xl border border-slate-800 shadow-md">
              <img
                src="/assets/bamboo-logo.png"
                alt="Bamboo Copter - Educate. Innovate. Elevate."
                height={64}
                style={{ maxHeight: '64px', width: 'auto', display: 'block' }}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </div>

            <p className="mt-4 text-xs text-slate-600 dark:text-slate-200 font-sub leading-relaxed max-w-sm">
              Empowering innovation in drone technology. India's trusted partner for defense tactical FPV systems, university drone laboratories, and DGCA licensed pilot certifications.
            </p>

            {/* Newsletter */}
            <div className="mt-6">
              <span className="text-[11px] font-mono text-slate-700 dark:text-slate-300 block mb-2 uppercase font-semibold">
                Subscribe to Aerospace Tech Bulletin
              </span>
              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-500 text-white dark:text-black font-mono text-xs font-bold hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              ) : (
                <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">✓ Telemetry bulletins subscribed</span>
              )}
            </div>
          </div>

          {/* Column 1: Fleet */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold mb-4">
              Tactical Fleet
            </h4>
            <ul className="space-y-2 text-xs font-sub text-slate-600 dark:text-slate-300">
              <li><Link href="/products/pramaan-10" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Pramaan 10 (Heavy-Lift)</Link></li>
              <li><Link href="/products/vernik-pro" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Vernik Pro (FPV Interceptor)</Link></li>
              <li><Link href="/products/avika-pro" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Avika Pro (AI Survey)</Link></li>
              <li><Link href="/products/bamboo-breeze-pro" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Bamboo Breeze Pro</Link></li>
              <li><Link href="/products/nano-bee" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Nano Bee (Micro Recon)</Link></li>
              <li><Link href="/products/devika-stem-kit" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Devika DIY Build Kit</Link></li>
              <li><Link href="/products" className="text-amber-600 dark:text-amber-400 font-semibold hover:underline">Explore Full Catalogue →</Link></li>
            </ul>
          </div>

          {/* Column 2: Ecosystem & Training */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold mb-4">
              Labs &amp; Training
            </h4>
            <ul className="space-y-2 text-xs font-sub text-slate-600 dark:text-slate-300">
              <li><Link href="/drone-lab-setup" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Turnkey Drone Lab Setup India</Link></li>
              <li><Link href="/fpv-training" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">FPV &amp; DGCA Pilot Training</Link></li>
              <li><Link href="/about" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Bamboo Copter Company Profile</Link></li>
              <li><Link href="/#academy" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Masterweek &amp; SkyMentor</Link></li>
              <li><Link href="/contact" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Procurement Inquiries</Link></li>
            </ul>
          </div>

          {/* Column 3: Certifications & Legal */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400 font-bold mb-4">
              Compliance & Legal
            </h4>
            <ul className="space-y-2 text-xs font-sub text-slate-600 dark:text-slate-300">
              <li><span className="text-emerald-700 dark:text-emerald-400 font-semibold">DGCA Remote Pilot Verified</span></li>
              <li><span className="text-slate-700 dark:text-slate-200">Make In India Recognized</span></li>
              <li><span className="text-slate-700 dark:text-slate-200">WPC Equipment Type Approval</span></li>
              <li><Link href="/contact" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Mission Consultation</Link></li>
              <li><Link href="/admin/login" className="text-slate-500 hover:text-amber-400 transition-colors flex items-center gap-1 font-mono text-[11px]"><Lock className="w-3 h-3" /> Ops Console</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} Bamboo Copter Pvt. Ltd. All rights reserved. Built with pride in India.
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>DEFENSE & ACADEMIC ECOSYSTEM</span>
            </span>

            <Link href="/admin/login" className="text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors text-[11px] flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </Link>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors shadow-xs cursor-pointer"
              title="Return to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
