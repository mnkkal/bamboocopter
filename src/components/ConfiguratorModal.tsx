'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Check, Send, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';
import { submitEnquiryAction } from '@/app/actions/enquiries';

interface ConfiguratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDrone?: string;
}

export const ConfiguratorModal: React.FC<ConfiguratorModalProps> = ({
  isOpen,
  onClose,
  initialDrone = 'Pramaan 10',
}) => {
  const [platform, setPlatform] = useState(initialDrone);
  const [mission, setMission] = useState('Tactical Defense');
  const [camera, setCamera] = useState('Dual 4K + Thermal FLIR');
  const [battery, setBattery] = useState('Extended Range 6S 10000mAh');
  const [radioLink, setRadioLink] = useState('Encrypted 900MHz Long Range');
  const [submitted, setSubmitted] = useState(false);
  const [missionCode, setMissionCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sync with prop when selected from outside cards
  useEffect(() => {
    if (initialDrone) {
      setPlatform(initialDrone);
    }
  }, [initialDrone]);

  // Escape key listener for accessible closing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Contact form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
  });

  const handleOptionChange = (setter: React.Dispatch<React.SetStateAction<string>>, val: string) => {
    sounds.playBlip(750, 0.04);
    setter(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    sounds.playLock();

    try {
      const res = await submitEnquiryAction({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        organization: formData.organization,
        product_name: platform,
        mission,
        camera,
        battery,
        radio_link: radioLink,
      });

      if (!res.success) {
        setErrorMessage(res.error || 'Failed to persist enquiry. Please verify inputs.');
        setIsSubmitting(false);
        return;
      }

      setMissionCode(res.referenceNo || `BC-ENQ-2026-${Math.floor(1000 + Math.random() * 9000)}`);
      setSubmitted(true);
      setIsSubmitting(false);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FEC44F', '#0284c7', '#10b981'],
      });
    } catch {
      setErrorMessage('A network error occurred while transmitting your request.');
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mission Aircraft Configurator"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative max-w-3xl w-full rounded-3xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-2xl my-8 text-slate-900 dark:text-slate-100 transition-colors"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            sounds.playBlip(500, 0.04);
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer"
          aria-label="Close configurator"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-black px-3 py-1.5 rounded-xl border border-slate-800 shadow-xs">
                <img
                  src="/assets/bamboo-logo.png"
                  alt="Bamboo Copter"
                  height={32}
                  style={{ maxHeight: '32px', width: 'auto', display: 'block' }}
                  className="h-8 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  TACTICAL MISSION CONFIGURATOR
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  CUSTOMIZE AIRFRAME
                </h2>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 font-sub mb-6">
              Tailor airframe avionics, camera payloads, battery chemistry, and radio telemetry to your operational parameters.
            </p>

            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-xs font-mono text-red-700 dark:text-red-300">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Option 1: Base Platform */}
              <div>
                <label className="block text-xs font-sub font-semibold tracking-wide text-slate-700 dark:text-slate-200 mb-2">
                  1. Select Base Airframe Platform
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {['Pramaan 10', 'Vernik Pro', 'Avika Pro', 'Bamboo Breeze Pro', 'Devika STEM Kit', 'Nano Bee'].map(
                    (p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => handleOptionChange(setPlatform, p)}
                        className={`p-3 rounded-xl text-left border font-body text-xs transition-all cursor-pointer ${
                          platform === p
                            ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-900 dark:text-amber-200 font-semibold shadow-xs'
                            : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 font-medium'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="truncate">{p}</span>
                          {platform === p && <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />}
                        </div>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Option 2: Primary Mission */}
              <div>
                <label className="block text-xs font-sub font-semibold tracking-wide text-slate-700 dark:text-slate-200 mb-2">
                  2. Operational Mission Vector
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    'Tactical Defense',
                    'Perimeter ISR',
                    'Himalayan Cargo',
                    'Pilot Training & Labs',
                  ].map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => handleOptionChange(setMission, m)}
                      className={`p-2.5 rounded-xl text-left border font-body text-xs transition-all cursor-pointer ${
                        mission === m
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-900 dark:text-amber-200 font-semibold shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 font-medium'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="truncate">{m}</span>
                        {mission === m && <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 3: Sensor Payload */}
              <div>
                <label className="block text-xs font-sub font-semibold tracking-wide text-slate-700 dark:text-slate-200 mb-2">
                  3. Optical / Thermal Sensor Payload
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    'Dual 4K + Thermal FLIR',
                    '1080p 120fps Low-Latency Digital HD',
                    'ToF LiDAR + Micro Mapping Gimbal',
                  ].map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => handleOptionChange(setCamera, c)}
                      className={`p-2.5 rounded-xl text-left border font-body text-xs transition-all cursor-pointer ${
                        camera === c
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-900 dark:text-amber-200 font-semibold shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 font-medium'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="truncate">{c}</span>
                        {camera === c && <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 4: Battery & Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sub font-semibold tracking-wide text-slate-700 dark:text-slate-200 mb-2">
                    4. Power / Battery Pack
                  </label>
                  <select
                    value={battery}
                    onChange={(e) => setBattery(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 font-body focus:border-amber-500 focus:outline-none"
                  >
                    <option>Extended Range 6S 10000mAh</option>
                    <option>High-Discharge 6S 4500mAh 100C</option>
                    <option>12S Semi-Solid Li-Ion Industrial (Pramaan)</option>
                    <option>Standard 4S 1500mAh Training</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sub font-semibold tracking-wide text-slate-700 dark:text-slate-200 mb-2">
                    5. Radio Control &amp; Telemetry
                  </label>
                  <select
                    value={radioLink}
                    onChange={(e) => setRadioLink(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 font-body focus:border-amber-500 focus:outline-none"
                  >
                    <option>Encrypted 900MHz Long Range (FHSS)</option>
                    <option>AES-256 Military Encrypted Link</option>
                    <option>2.4GHz ExpressLRS Ultra-Low Latency</option>
                    <option>4G/5G Mesh Cellular Relay</option>
                  </select>
                </div>
              </div>

              {/* Contact Information */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <span className="block text-xs font-sub font-semibold tracking-wide text-slate-700 dark:text-slate-200 mb-3">
                  Officer / Engineer Contact Information
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-sm">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Commander R. V. Pillai"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Official Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="commander@defense.gov.in"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98200 00000"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Organization / Base</label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Indian Army / IIT Aerospace Lab"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-btn text-xs bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Mission Blueprint to Database...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Official Blueprint Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Submission Confirmation View */
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 flex items-center justify-center">
              <Check className="w-8 h-8" />
            </div>

            <span className="inline-block text-xs font-mono font-bold uppercase px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
              MISSION CODE: {missionCode}
            </span>

            <h3 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">
              BLUEPRINT DISPATCHED!
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-300 font-sub max-w-md mx-auto">
              Thank you, <span className="text-slate-900 dark:text-white font-bold">{formData.name}</span>. Your enquiry has been securely logged in our defense system under reference{' '}
              <span className="text-amber-700 dark:text-amber-400 font-mono font-bold">{missionCode}</span>. Our lead aerospace systems engineer will contact you at{' '}
              <span className="text-amber-700 dark:text-amber-400 font-mono font-bold">{formData.email}</span> within 4 business hours.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left max-w-md mx-auto font-mono text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
              <div><span className="text-slate-400 dark:text-slate-500 font-semibold">PLATFORM:</span> {platform}</div>
              <div><span className="text-slate-400 dark:text-slate-500 font-semibold">MISSION:</span> {mission}</div>
              <div><span className="text-slate-400 dark:text-slate-500 font-semibold">PAYLOAD:</span> {camera}</div>
              <div><span className="text-slate-400 dark:text-slate-500 font-semibold">POWER:</span> {battery}</div>
              <div><span className="text-slate-400 dark:text-slate-500 font-semibold">LINK:</span> {radioLink}</div>
              <div><span className="text-slate-400 dark:text-slate-500 font-semibold">PERSISTENCE:</span> DATABASE VERIFIED</div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-8 py-3 rounded-xl font-heading text-xs font-bold uppercase tracking-wider bg-slate-900 dark:bg-amber-500 text-white dark:text-black hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-black transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
