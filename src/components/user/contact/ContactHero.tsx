import React from "react";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const ContactHero: React.FC = () => {
  const handleContactScroll = () => {
    document.getElementById("contact-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative flex min-h-130 items-center justify-center overflow-hidden bg-evniva-teal px-5 py-16 sm:min-h-140 sm:px-6 sm:py-20 lg:min-h-150 lg:px-8">
      <img
        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85"
        alt="Team connecting and working together"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-evniva-teal/55" />
      <div className="absolute inset-0 bg-linear-to-r from-[#06272a]/80 via-[#06272a]/55 to-[#06272a]/30" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#06272a]/45" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        {/* Left Content */}
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/75 sm:text-[11px]">
              Get in Touch
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] text-white sm:text-5xl md:text-6xl">
            Let's Connect
            <br />
            <span className="italic text-evniva-coral">
              We're Here for You.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-xs leading-6 text-white/75 sm:text-sm sm:leading-7">
            Have a question or need help? Our team is just a message away.
          </p>

          <button
            type="button"
            onClick={handleContactScroll}
            className="group relative mt-7 inline-flex h-11 items-center cursor-pointer justify-center gap-2 overflow-hidden rounded-full bg-evniva-coral px-7 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:bg-evniva-coral-hover sm:h-12 sm:text-sm"
          >
            <span className="relative z-10 flex items-center gap-2">
              Send a Message
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
            <span className="absolute inset-y-0 -left-10 w-7 rotate-12 bg-white/30 blur-sm transition-all duration-500 group-hover:left-[115%]" />
          </button>
        </div>

        {/* Contact Details Card */}
        <div className="w-full max-w-md justify-self-start rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-6 lg:justify-self-end">
          <div className="mb-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-evniva-coral">
              Contact Details
            </span>
            <h2 className="mt-2 font-display text-2xl text-white sm:text-3xl">
              Let's Talk.
            </h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-evniva-coral">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[10px] text-white/55">Email</p>
                <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                  hello@evniva.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-evniva-coral">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[10px] text-white/55">Phone</p>
                <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-evniva-coral">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[10px] text-white/55">Location</p>
                <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                  Kolkata, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-evniva-coral">
                <Clock3 size={18} />
              </div>
              <div>
                <p className="text-[10px] text-white/55">Support Hours</p>
                <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                  Mon – Sat, 10 AM – 6 PM
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-4 text-[10px] text-white/65 sm:text-xs">
            <MessageCircle size={14} className="text-evniva-coral" />
            Happy to help you.
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
