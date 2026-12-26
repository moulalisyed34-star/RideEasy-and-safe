import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { PICKUP_LOCATIONS } from '../data/vehicles';
import { isValidEmail, isValidPhone, saveContactMessage } from '../utils/storage';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Booking Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !isValidPhone(phone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    saveContactMessage({
      id: `msg_${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="bg-[#f4f7fb] min-h-[75vh]">
      <section className="bg-[#0b1b34] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Questions about pickup hubs, long-term rentals, or an active reservation?
            Send us a message and our support desk will assist you.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Dark Navy Info Panel */}
          <aside className="lg:col-span-5 rounded-xl bg-[#0b1b34] text-white p-8 sm:p-10 flex flex-col justify-between gap-10">
            <div>
              <h2 className="font-display text-2xl font-bold">RideEasy Support Desk</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Our reservations specialists are available seven days a week to help
                with vehicle selection, extensions, and roadside support.
              </p>

              <dl className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-slate-400">Phone</dt>
                    <dd className="font-semibold text-white tabular-nums">
                      +1 (555) 290-4812
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-slate-400">Email</dt>
                    <dd className="font-semibold text-white">
                      support@rideeasy.example
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-slate-400">Hours</dt>
                    <dd className="font-semibold text-white">
                      Daily, 7:00 AM – 10:00 PM
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="pt-8 border-t border-white/15">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate-300" aria-hidden="true" />
                Pickup Hubs
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {PICKUP_LOCATIONS.map((hub) => (
                  <li key={hub}>{hub}</li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Crisp White Form */}
          <section className="lg:col-span-7 rounded-xl bg-white p-8 sm:p-10 border border-slate-200 shadow-xs">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <CheckCircle2
                  className="h-10 w-10 text-emerald-700"
                  aria-hidden="true"
                />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#0b1b34]">
                  Message sent
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                  Thank you for reaching out to RideEasy. Your inquiry has been saved, and
                  our team typically responds within one business hour.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-md bg-[#0b1b34] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h2 className="font-display text-2xl font-bold text-[#0b1b34]">
                  Send a Message
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0b1b34]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Sam Rivera"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                      required
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-rose-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0b1b34]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                      required
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0b1b34]"
                    >
                      Phone <span className="font-normal text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="+1 555 234 5678"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-rose-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#0b1b34]"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] focus:border-[#1d4ed8]"
                    >
                      <option value="Booking Inquiry">Booking Inquiry</option>
                      <option value="Corporate & Long-Term">Corporate &amp; Long-Term</option>
                      <option value="Roadside Assistance">Roadside Assistance</option>
                      <option value="Feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0b1b34]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder="Tell us about your trip dates, preferred vehicle, or question..."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0b1b34] placeholder:text-slate-400 focus:border-[#1d4ed8] resize-y"
                    required
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-rose-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md bg-[#0b1b34] px-7 py-3 text-sm font-semibold text-white cursor-pointer transition-colors hover:bg-[#1d4ed8] min-h-[46px]"
                >
                  Send Message
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
