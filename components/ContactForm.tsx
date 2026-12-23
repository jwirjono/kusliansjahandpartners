'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
  preference: 'Email'
};

export default function ContactForm() {
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isBot = new FormData(e.currentTarget).has('botcheck');
    setStatus('sending');
    try {
      if (isBot) throw new Error('Honeypot was ticked');
      // The access key is public by design and decides which inbox receives the enquiry.
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `Website enquiry from ${formState.name}`,
          ...formState
        }),
        signal: AbortSignal.timeout(20000)
      });
      const result = await response.json();
      if (!result.success) throw new Error(`Web3Forms: ${response.status} ${result.message ?? ''}`);
      setFormState(EMPTY_FORM);
      setStatus('sent');
    } catch (error) {
      console.error('Enquiry not sent:', error);
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="space-y-10">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name</label>
          <input
            required
            type="text"
            value={formState.name}
            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            className="w-full bg-transparent border-b border-slate-200 py-4 text-2xl font-light uppercase tracking-tighter focus:outline-none focus:border-[#0041D2] transition-colors placeholder:text-slate-100"
            placeholder="Identity / Entity"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
            <input
              required
              type="email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              className="w-full bg-transparent border-b border-slate-200 py-4 text-2xl font-light uppercase tracking-tighter focus:outline-none focus:border-[#0041D2] transition-colors placeholder:text-slate-100"
              placeholder="reach@domain.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
            <input
              type="tel"
              value={formState.phone}
              onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
              className="w-full bg-transparent border-b border-slate-200 py-4 text-2xl font-light uppercase tracking-tighter focus:outline-none focus:border-[#0041D2] transition-colors placeholder:text-slate-100"
              placeholder="+00 (0) 000 0000"
            />
          </div>
        </div>

        <div className="space-y-2 relative">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Preferred Contact Method</label>
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full bg-transparent border-b border-slate-200 py-4 text-2xl font-light uppercase tracking-tighter flex items-center justify-between cursor-pointer group"
          >
            <span className={cn(formState.preference === '' ? 'text-slate-100' : 'text-slate-900')}>
              {formState.preference || 'Select Method'}
            </span>
            <ChevronDown size={24} className={cn('transition-transform duration-300', isDropdownOpen ? 'rotate-180' : '')} />
          </div>
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 w-full bg-white border border-slate-100 shadow-2xl z-20 overflow-hidden"
              >
                {['Email', 'WhatsApp', 'Phone'].map((method) => (
                  <div
                    key={method}
                    onClick={() => {
                      setFormState({ ...formState, preference: method });
                      setIsDropdownOpen(false);
                    }}
                    className="px-6 py-4 hover:bg-slate-50 cursor-pointer text-sm uppercase tracking-widest transition-colors border-b border-slate-50 last:border-0"
                  >
                    {method}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Message</label>
          <textarea
            required
            rows={4}
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            className="w-full bg-transparent border-b border-slate-200 py-4 text-2xl font-light uppercase tracking-tighter focus:outline-none focus:border-[#0041D2] transition-colors placeholder:text-slate-100 resize-none"
            placeholder="Vision / Project / Inquiry"
          />
        </div>

        {/* Honeypot: visitors never see it, bots that tick every box do. */}
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

        <button
          type="submit"
          disabled={status === 'sending'}
          className="group w-full flex items-center justify-between bg-black text-white px-8 py-6 hover:bg-[#0041D2] transition-all duration-500 ring-1 ring-black hover:ring-[#0041D2] disabled:opacity-50"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.8em]">{status === 'sending' ? 'Sending' : 'Send Inquiry'}</span>
          <Send size={16} strokeWidth={1.5} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
        </button>

        <div role="status" className="text-sm font-light text-slate-900">
          {status === 'sent' && 'Thank you for your message. We will get back to you shortly.'}
          {status === 'error' && (
            <span className="text-red-600">
              Your message could not be sent. Please try again, or email{' '}
              <a href="mailto:kevin@kusliansjahandpartners.com" className="underline">kevin@kusliansjahandpartners.com</a>.
            </span>
          )}
        </div>
      </form>
    </motion.div>
  );
}
