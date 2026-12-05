import React from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";

const inputClass =
  "h-11 w-full cursor-text rounded-xl border border-evniva-dark/10 bg-evniva-cream/70 px-4 text-xs text-evniva-dark outline-none transition placeholder:text-evniva-muted focus:border-evniva-coral focus:bg-white focus:ring-2 focus:ring-evniva-coral/10";

const ContactForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section
      id="contact-form"
      className="scroll-mt-24 bg-evniva-cream px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Left Content */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-evniva-coral" />
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
              Get In Touch
            </p>
          </div>

          <h2 className="font-display text-3xl leading-tight text-evniva-dark sm:text-4xl">
            Tell Us What's
            <span className="block italic text-evniva-coral">
              On Your Mind.
            </span>
          </h2>

          <p className="mt-4 max-w-sm text-xs leading-6 text-evniva-dark/60 sm:text-sm sm:leading-7">
            Have something to ask or share? Drop us a message and our team will
            be happy to assist you.
          </p>

          {/* Contact Details */}
          <div className="mt-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-evniva-teal/10 text-evniva-teal">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[10px] text-evniva-muted">Email Support</p>
                <p className="mt-1 text-xs font-semibold text-evniva-dark">
                  hello@evniva.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-evniva-teal/10 text-evniva-teal">
                <MessageCircle size={18} />
              </div>
              <div>
                <p className="text-[10px] text-evniva-muted">We're Listening</p>
                <p className="mt-1 text-xs font-semibold text-evniva-dark">
                  Your feedback matters to us.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-evniva-dark/10 bg-[#fffdf8] p-6 shadow-[0_12px_40px_rgba(6,39,42,0.06)] sm:p-8 lg:p-9">
          <div className="mb-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-evniva-coral/20 bg-evniva-coral/10 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-evniva-coral" />
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-evniva-coral">
                Send a Message
              </p>
            </div>

            <h3 className="font-display text-2xl text-evniva-dark sm:text-3xl">
              How Can We Help?
            </h3>

            <p className="mt-2 text-xs leading-6 text-evniva-dark/55 sm:text-sm">
              Fill in the details below to get in touch.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold text-evniva-dark"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold text-evniva-dark"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold text-evniva-dark"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What can we help you with?"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold text-evniva-dark"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Write your message here..."
                required
                className={`${inputClass} h-auto resize-none py-3`}
              />
            </div>

            <button
              type="submit"
              className="group flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-evniva-coral px-6 text-xs font-bold text-white transition-all duration-300 hover:bg-evniva-coral-hover"
            >
              Send Your Message
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <p className="text-center text-[10px] text-evniva-muted">
              Your information will be kept private.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
