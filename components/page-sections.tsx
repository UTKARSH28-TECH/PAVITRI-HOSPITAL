"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Clock3,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Star
} from 'lucide-react';
import {
  aboutPoints,
  contactCards,
  departments,
  doctorSpecialties,
  features,
  milestones,
  services,
  stats,
  testimonials
} from '@/lib/site-data';
import { useMemo, useState } from 'react';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
    </div>
  );
}

function SectionCard({
  title,
  description,
  icon: Icon
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <article className="group rounded-3xl border border-line bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition group-hover:gap-3">
        Learn More <ChevronRight className="h-4 w-4" />
      </button>
    </article>
  );
}

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid bg-[size:22px_22px] opacity-50" />
      <div className="section-shell section-padding relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <motion.div initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.55 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
            <HeartPulse className="h-4 w-4" />
            Giridih, Jharkhand healthcare demo
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-ink text-balance sm:text-5xl lg:text-6xl">
            Advanced Healthcare with Compassion and Excellence
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Pavitri Hospital provides comprehensive healthcare services, advanced diagnostics,
            orthopedic expertise, and patient-centered care for families across Giridih and Jharkhand.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-teal-500 px-6 py-4 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
            >
              Book Appointment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:text-brand-700"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-line bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.04)]">
                <stat.icon className="h-5 w-5 text-brand-600" />
                <div className="mt-4 text-2xl font-semibold text-ink">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative"
        >
          <div className="absolute -left-6 top-12 hidden h-24 w-24 rounded-full bg-teal-200/60 blur-3xl lg:block" />
          <div className="absolute -right-4 bottom-4 hidden h-24 w-24 rounded-full bg-brand-200/60 blur-3xl lg:block" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-line bg-white p-4 shadow-soft sm:row-span-2">
              <div className="h-full rounded-[1.5rem] bg-[linear-gradient(135deg,rgba(15,130,255,0.14),rgba(23,166,160,0.18))] p-5">
                <div className="rounded-[1.4rem] border border-white/70 bg-white/80 p-5 shadow-soft">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-500">Hospital image placeholder</p>
                      <p className="mt-1 text-xl font-semibold text-ink">Modern care environment</p>
                    </div>
                    <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                      <MapPin className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-6 h-64 rounded-[1.4rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),rgba(222,239,255,0.92)_30%,rgba(199,231,255,0.75))] p-5">
                    <div className="flex h-full items-center justify-center rounded-[1.2rem] border border-dashed border-brand-200 bg-white/50 text-center">
                      <div>
                        <div className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-700">
                          Placeholder
                        </div>
                        <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
                          Replace with a real hospital interior photo for the production website.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-line bg-white p-5 shadow-soft">
              <div className="rounded-[1.4rem] bg-slate-950 p-5 text-white">
                <p className="text-sm uppercase tracking-[0.28em] text-teal-200">Featured Doctor</p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-white/10 text-sm font-semibold uppercase tracking-[0.24em] text-teal-100">
                    Photo
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold">Dr. Ritesh Kumar Sinha</h2>
                    <p className="mt-1 text-sm text-slate-300">MBBS · MS (Orthopaedics)</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Bone specialist and orthopedic surgeon specializing in fractures, trauma care,
                  arthritis management, and musculoskeletal conditions.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-line bg-white p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-teal-50 p-3 text-teal-700">
                  <Clock3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Trusted by patients</p>
                  <p className="text-lg font-semibold text-ink">Expert specialists and modern diagnostics</p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {['Patient-first consultation flow', 'Comfortable waiting experience', 'Efficient diagnostics support'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="bg-mist">
      <div className="section-shell section-padding">
        <SectionTitle
          eyebrow="About Pavitri Hospital"
          title="Trusted healthcare for Giridih families"
          description="Pavitri Hospital brings together patient-centered care, advanced facilities, and experienced doctors to create a dependable healthcare experience."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ duration: 0.5 }} className="rounded-[2rem] border border-line bg-white p-6 shadow-soft">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-[linear-gradient(160deg,rgba(15,130,255,0.16),rgba(23,166,160,0.12))] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Modern image layout</p>
                <div className="mt-4 h-52 rounded-[1.25rem] border border-dashed border-brand-200 bg-white/80 p-4 text-sm text-slate-500">
                  Placeholder for a hospital exterior or reception image. Replace with real visuals later.
                </div>
              </div>
              <div className="space-y-4">
                {aboutPoints.map((point) => (
                  <div key={point} className="rounded-2xl border border-line bg-white p-4 text-sm leading-6 text-slate-600 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-3">
              {milestones.map((milestone, index) => (
                <motion.div key={milestone.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ duration: 0.4, delay: index * 0.08 }} className="rounded-[1.75rem] border border-line bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
                  <div className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">0{index + 1}</div>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{milestone.detail}</p>
                </motion.div>
              ))}
            </div>

            <div className="rounded-[2rem] border border-line bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-brand-50 p-3 text-brand-700">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-ink">Why patients trust us</h3>
                  <p className="text-sm text-slate-500">Reliable care, modern diagnostics, and consistent support.</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {['Clear medical guidance', 'Comfortable consultation experience', 'Efficient support staff', 'Comprehensive treatment planning'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-brand-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DoctorSection() {
  return (
    <section id="doctor" className="section-padding">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Meet our specialist"
          title="Dr. Ritesh Kumar Sinha"
          description="Experienced orthopedic surgeon focused on bone and joint disorders, fractures, trauma care, and compassionate patient treatment."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ duration: 0.45 }} className="rounded-[2rem] border border-line bg-gradient-to-br from-slate-950 via-slate-900 to-brand-900 p-6 text-white shadow-soft">
            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-teal-200">Doctor image placeholder</p>
                  <h3 className="mt-3 text-3xl font-semibold">Orthopedic expertise with a patient-first approach</h3>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-teal-200">
                  <HeartPulse className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-6 h-72 rounded-[1.4rem] border border-dashed border-white/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-5">
                <div className="flex h-full items-center justify-center rounded-[1.2rem] bg-white/5 text-center text-sm leading-6 text-slate-300">
                  Replace this placeholder with a professional portrait of Dr. Ritesh Kumar Sinha.
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ duration: 0.45, delay: 0.1 }} className="rounded-[2rem] border border-line bg-white p-7 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Professional profile</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span className="rounded-full bg-brand-50 px-4 py-2 font-medium text-brand-700">MBBS</span>
              <span className="rounded-full bg-brand-50 px-4 py-2 font-medium text-brand-700">MS (Orthopaedics)</span>
              <span className="rounded-full bg-brand-50 px-4 py-2 font-medium text-brand-700">Bone Specialist</span>
            </div>

            <p className="mt-6 text-base leading-7 text-slate-600">
              Dr. Ritesh Kumar Sinha specializes in bone and joint disorders, fracture treatment, trauma care,
              arthritis management, orthopedic consultations, and musculoskeletal conditions. His approach combines
              accurate diagnosis with compassionate, personalized treatment plans.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {doctorSpecialties.map((specialty) => (
                <div key={specialty} className="flex items-center gap-3 rounded-2xl border border-line bg-mist px-4 py-3 text-sm font-medium text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  {specialty}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#appointment" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-700">
                Book Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-4 text-sm font-semibold text-slate-700">
                <Phone className="h-4 w-4" />
                Call Specialist Desk
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="bg-mist">
      <div className="section-shell section-padding">
        <SectionTitle
          eyebrow="Services"
          title="Complete care, organized around patient needs"
          description="A modern hospital website should present services with clarity, trust, and simple next steps."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <SectionCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section className="section-padding">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Why choose us"
          title="Thoughtful details that improve confidence"
          description="The experience feels premium because every interaction is designed around clarity, comfort, and safety."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div key={feature} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ duration: 0.35, delay: index * 0.04 }} className="rounded-[1.6rem] border border-line bg-white p-5 shadow-[0_10px_36px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-soft">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">{feature}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Built into the patient journey from first call to follow-up care.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-mist">
      <div className="section-shell section-padding">
        <SectionTitle
          eyebrow="Patient testimonials"
          title="Feedback that reflects real confidence"
          description="Modern healthcare websites should feel grounded in trust. These sample testimonials show how the experience can be presented."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-[1.8rem] border border-line bg-white p-6 shadow-soft">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{testimonial.quote}</p>
              <div className="mt-6 border-t border-line pt-4">
                <div className="font-semibold text-ink">{testimonial.name}</div>
                <div className="text-sm text-slate-500">{testimonial.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AppointmentSection() {
  const initialState = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',
      department: departments[0],
      preferredDate: '',
      message: ''
    }),
    []
  );
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialState);
  }

  return (
    <section id="appointment" className="section-padding">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Appointment booking"
          title="Book a visit with the hospital team"
          description="A polished appointment form creates a straightforward next step and helps the site feel like a real clinic experience."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ duration: 0.45 }} onSubmit={handleSubmit} className="rounded-[2rem] border border-line bg-white p-6 shadow-soft">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Name
                <input
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  required
                  className="rounded-2xl border border-line bg-mist px-4 py-3 outline-none transition focus:border-brand-300"
                  placeholder="Your full name"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Phone Number
                <input
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  required
                  className="rounded-2xl border border-line bg-mist px-4 py-3 outline-none transition focus:border-brand-300"
                  placeholder="Mobile number"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  required
                  className="rounded-2xl border border-line bg-mist px-4 py-3 outline-none transition focus:border-brand-300"
                  placeholder="name@example.com"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Department
                <select
                  value={form.department}
                  onChange={(event) => updateField('department', event.target.value)}
                  className="rounded-2xl border border-line bg-mist px-4 py-3 outline-none transition focus:border-brand-300"
                >
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Preferred Date
                <input
                  type="date"
                  value={form.preferredDate}
                  onChange={(event) => updateField('preferredDate', event.target.value)}
                  className="rounded-2xl border border-line bg-mist px-4 py-3 outline-none transition focus:border-brand-300"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
                Message
                <textarea
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  rows={5}
                  className="rounded-3xl border border-line bg-mist px-4 py-3 outline-none transition focus:border-brand-300"
                  placeholder="Tell us about your concern or preferred consultation time"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-teal-500 px-6 py-4 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]">
                Book Appointment <ArrowRight className="h-4 w-4" />
              </button>
              {submitted ? (
                <div className="rounded-full bg-teal-50 px-4 py-3 text-sm font-medium text-teal-700">
                  Appointment request received. Our team will contact you soon.
                </div>
              ) : (
                <div className="text-sm text-slate-500">Demo form with success message on submission.</div>
              )}
            </div>
          </motion.form>

          <div className="grid gap-5">
            <div className="rounded-[2rem] border border-line bg-gradient-to-br from-brand-700 via-brand-600 to-teal-500 p-6 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-brand-50">Emergency contact banner</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="rounded-2xl bg-white/10 p-3">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-semibold">Need urgent help?</div>
                  <div className="text-sm text-brand-50/90">Call the hospital desk for immediate guidance.</div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {contactCards.map((card) => (
                <div key={card.title} className="rounded-[1.8rem] border border-line bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
                  <div className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">{card.title}</div>
                  <div className="mt-3 text-base font-medium text-ink">{card.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-mist">
      <div className="section-shell section-padding">
        <SectionTitle
          eyebrow="Contact"
          title="Find Pavitri Hospital easily"
          description="The contact section should be direct, easy to scan, and confidence-building for families looking for care."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-5">
            <div className="rounded-[2rem] border border-line bg-white p-6 shadow-soft">
              <div className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Pavitri Hospital</div>
              <h3 className="mt-3 text-2xl font-semibold text-ink">Pandardih, Sihodih, Jharkhand - 815302</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                A clean, modern contact area makes it easy for patients to get directions, confirm timings, and plan visits.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.8rem] border border-line bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
                <Phone className="h-5 w-5 text-brand-700" />
                <div className="mt-4 text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Phone</div>
                <div className="mt-2 text-base font-medium text-ink">+91 XXXXXXXXXX</div>
              </div>
              <div className="rounded-[1.8rem] border border-line bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
                <MapPin className="h-5 w-5 text-teal-600" />
                <div className="mt-4 text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Working Hours</div>
                <div className="mt-2 text-base font-medium text-ink">Mon-Sat: 9 AM - 7 PM</div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-brand-100 bg-brand-50 p-6 text-brand-900">
              <div className="text-sm font-semibold uppercase tracking-[0.24em]">Emergency support</div>
              <p className="mt-3 text-sm leading-6 text-brand-900/80">
                For urgent medical concerns, contact the front desk immediately for guidance and next steps.
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-line bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between gap-4 px-1 pb-5">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">Interactive map placeholder</div>
                <h3 className="mt-2 text-2xl font-semibold text-ink">Directions and location preview</h3>
              </div>
              <div className="rounded-2xl bg-mist px-4 py-3 text-sm font-medium text-slate-600">Map embed area</div>
            </div>
            <div className="flex h-[420px] items-center justify-center rounded-[1.8rem] bg-[radial-gradient(circle_at_top,rgba(15,130,255,0.12),rgba(23,166,160,0.1)_40%,rgba(248,251,255,1)_72%)] p-6 text-center">
              <div className="max-w-sm rounded-[1.8rem] border border-dashed border-brand-200 bg-white/80 p-8 shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
                <MapPin className="mx-auto h-10 w-10 text-brand-700" />
                <p className="mt-4 text-lg font-semibold text-ink">Map placeholder</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Replace this block with a live Google Map or a location iframe when moving to production.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-slate-950 text-white">
      <div className="section-shell section-padding">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-teal-400 text-white shadow-glow">
                <HeartPulse className="h-5 w-5" />
              </span>
              <div>
                <div className="text-lg font-semibold">Pavitri Hospital</div>
                <div className="text-xs uppercase tracking-[0.24em] text-slate-400">Trusted healthcare</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              A premium hospital website demo designed to reflect modern healthcare branding, clear communication,
              and a patient-first experience.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Quick links</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li><Link href="#about">About</Link></li>
              <li><Link href="#doctor">Doctor</Link></li>
              <li><Link href="#appointment">Book Appointment</Link></li>
              <li><Link href="#contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>Orthopedic Care</li>
              <li>Diagnostics</li>
              <li>Cardiac Care</li>
              <li>Health Checkups</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>Pandardih, Sihodih, Jharkhand - 815302</li>
              <li>+91 XXXXXXXXXX</li>
              <li>info@pavitrihospital.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Pavitri Hospital. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-white/5 px-3 py-2">Facebook</span>
            <span className="rounded-full bg-white/5 px-3 py-2">Instagram</span>
            <span className="rounded-full bg-white/5 px-3 py-2">LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}