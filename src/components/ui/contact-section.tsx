'use client';

import { Mail, Phone, MapPin, Clock, Github, Linkedin, CheckCircle, X } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Message sent successfully! I\'ll get back to you soon.',
        });
        // Reset form
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Something went wrong. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-black py-24 text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            Get In Touch
          </h2>
          <p className="text-base text-zinc-400 md:text-lg">
            Let&apos;s discuss your next project or just say hello
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left Column: Let's Connect */}
          <div>
            <h3 className="mb-4 text-2xl font-semibold text-white">
              Let&apos;s Connect
            </h3>
            <p className="mb-8 text-base leading-relaxed text-zinc-300">
              I&apos;m always interested in new opportunities and interesting
              projects. Whether you have a question or just want to say hi, feel
              free to reach out!
            </p>

            <div className="mb-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">Email</p>
                  <a
                    href="mailto:mbengbright3@gmail.com"
                    className="text-sm text-white hover:text-zinc-300"
                  >
                    mbengbright3@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">Phone</p>
                  <a
                    href="tel:+237691890832"
                    className="text-sm text-white hover:text-zinc-300"
                  >
                    +237 6 91 89 08 32
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">Location</p>
                  <p className="text-sm text-white">Cameroon / Remote</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">
                    Response Time
                  </p>
                  <p className="text-sm text-white">Usually within 24 hours</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-semibold text-white">
                Follow Me
              </h4>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Daltonk200"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/20 bg-black/40 text-white transition hover:border-white/40 hover:bg-white/5"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mbeng-bright-041b582a0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/20 bg-black/40 text-white transition hover:border-white/40 hover:bg-white/5"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Send a Message */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold text-white">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 text-white placeholder-zinc-500 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                  className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 text-white placeholder-zinc-500 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/20"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hello..."
                  rows={6}
                  required
                  className="w-full rounded-lg border border-white/20 bg-black/40 px-4 py-3 text-white placeholder-zinc-500 focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/20 resize-none"
                />
              </div>

              {submitStatus.type && (
                <div
                  className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-all ${
                    submitStatus.type === 'success'
                      ? 'bg-green-500/20 border-green-500/40 text-green-100'
                      : 'bg-red-500/20 border-red-500/40 text-red-300'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-400" />
                  ) : (
                    <X className="h-5 w-5 flex-shrink-0 text-red-400" />
                  )}
                  <p className="flex-1">{submitStatus.message}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_0_35px_rgba(255,255,255,0.35)] transition hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

