import React from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Pencil,
  Save,
  X,
} from "lucide-react";

const ProfileInformationForm: React.FC = () => {
  return (
    <section className="rounded-2xl border border-evniva-teal/10 bg-white p-6 shadow-sm sm:p-8">
      {/* Form Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-evniva-teal/10 pb-6">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-0.5 w-6 rounded-full bg-evniva-coral" />
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
              Account Settings
            </p>
          </div>

          <h2 className="font-display text-2xl text-evniva-text sm:text-3xl">
            Personal Information
          </h2>

          <p className="mt-2 text-sm leading-6 text-evniva-muted">
            Update your personal details and contact information.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-evniva-teal/15 px-4 py-2 text-sm font-semibold cursor-pointer text-evniva-teal transition-colors hover:bg-evniva-cream"
        >
          <Pencil size={15} />
          Edit Profile
        </button>
      </div>

      {/* Form Fields */}
      <div className="mt-7">
        <div className="mb-5">
          <h3 className="text-sm font-bold text-evniva-text">Basic Details</h3>
          <p className="mt-1 text-xs text-evniva-muted">
            Your name and primary contact information.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-xs font-bold text-evniva-text">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-evniva-teal/10 bg-evniva-cream/50 px-4 py-3.5 transition-colors focus-within:border-evniva-coral">
              <UserRound size={17} className="shrink-0 text-evniva-muted" />
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full bg-transparent text-sm text-evniva-text outline-none placeholder:text-evniva-muted"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-xs font-bold text-evniva-text">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-evniva-teal/10 bg-evniva-cream/50 px-4 py-3.5 transition-colors focus-within:border-evniva-coral">
              <Mail size={17} className="shrink-0 text-evniva-muted" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent text-sm text-evniva-text outline-none placeholder:text-evniva-muted"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-xs font-bold text-evniva-text">
              Phone Number
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-evniva-teal/10 bg-evniva-cream/50 px-4 py-3.5 transition-colors focus-within:border-evniva-coral">
              <Phone size={17} className="shrink-0 text-evniva-muted" />
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full bg-transparent text-sm text-evniva-text outline-none placeholder:text-evniva-muted"
              />
            </div>
          </div>

          {/* Gender - Optional */}
          <div>
            <label className="mb-3 block text-xs font-bold text-evniva-text">
              Gender{" "}
              <span className="font-normal text-evniva-muted">(Optional)</span>
            </label>

            <div className="flex flex-wrap gap-3">
              {[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Other", value: "other" },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-evniva-teal/10 bg-evniva-cream/50 px-4 py-3 text-sm text-evniva-text transition-colors has-[:checked]:border-evniva-coral has-[:checked]:bg-evniva-coral/5"
                >
                  <input
                    type="radio"
                    name="gender"
                    value={option.value}
                    className="accent-evniva-coral"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          {/* Date of Birth */}
          <div>
            <label className="mb-2 block text-xs font-bold text-evniva-text">
              Date of Birth
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-evniva-teal/10 bg-evniva-cream/50 px-4 py-3.5 transition-colors focus-within:border-evniva-coral">
              <CalendarDays size={17} className="shrink-0 text-evniva-muted" />
              <input
                type="date"
                className="w-full bg-transparent text-sm text-evniva-text outline-none"
              />
            </div>
          </div>

          {/* Location */}
          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-bold text-evniva-text">
              Location
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-evniva-teal/10 bg-evniva-cream/50 px-4 py-3.5 transition-colors focus-within:border-evniva-coral">
              <MapPin size={17} className="shrink-0 text-evniva-muted" />
              <input
                type="text"
                placeholder="Enter your city"
                className="w-full bg-transparent text-sm text-evniva-text outline-none placeholder:text-evniva-muted"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-evniva-teal/10 pt-6">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-evniva-teal/15 px-5 py-2.5 text-sm font-semibold cursor-pointer text-evniva-teal transition-colors hover:bg-evniva-cream"
        >
          <X size={16} />
          Cancel
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-evniva-coral px-5 py-2.5 text-sm font-semibold cursor-pointer text-white transition-colors hover:bg-evniva-coral-hover"
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>
    </section>
  );
};

export default ProfileInformationForm;
