import React from "react";
import {
  UserRound,
  Camera,
  ShieldCheck,
  CalendarDays,
  Mail,
} from "lucide-react";

import type { ProfileOverviewProps } from "../../../types/interfaces/user/profile";

const ProfileOverview: React.FC<ProfileOverviewProps> = ({ name, email }) => {
  return (
    <aside className="overflow-hidden rounded-2xl border border-evniva-teal/10 bg-white shadow-sm">
      {/* Profile Banner */}
      <div className="relative h-28 bg-evniva-teal">
        <div className="absolute -right-8 -top-12 h-32 w-32 rounded-full border border-white/10" />
        <div className="absolute -bottom-16 right-12 h-32 w-32 rounded-full border border-white/10" />

        <span className="absolute left-6 top-5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-evniva-cream">
          My Account
        </span>
      </div>

      <div className="px-6 pb-7">
        {/* Avatar */}
        <div className="-mt-12 flex justify-center">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-evniva-cream shadow-sm">
            <UserRound size={42} className="text-evniva-teal" />

            <label
              htmlFor="profile-photo"
              aria-label="Change profile photo"
              className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-evniva-coral text-white transition-colors hover:bg-evniva-coral-hover"
            >
              <Camera size={15} />
            </label>

            <input
              id="profile-photo"
              type="file"
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>

        {/* User Details */}
        <div className="mt-4 text-center">
          <h2 className="font-display text-2xl text-evniva-text">{name}</h2>

          <p className="mt-1 break-all text-sm text-evniva-muted">{email}</p>

          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-evniva-cream px-3 py-1.5 text-xs font-semibold text-evniva-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-evniva-coral" />
            EVNIVA Member
          </span>
        </div>

        {/* Account Details */}
        <div className="mt-7 border-t border-evniva-teal/10 pt-5">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
            Account Details
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-evniva-cream">
                <Mail size={17} className="text-evniva-coral" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-evniva-muted">Email Address</p>
                <p className="break-all text-sm font-semibold text-evniva-text">
                  {email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-evniva-cream">
                <ShieldCheck size={17} className="text-evniva-coral" />
              </div>

              <div>
                <p className="text-xs text-evniva-muted">Account Type</p>
                <p className="text-sm font-semibold text-evniva-text">
                  Personal Account
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-evniva-cream">
                <CalendarDays size={17} className="text-evniva-coral" />
              </div>

              <div>
                <p className="text-xs text-evniva-muted">Member Since</p>
                <p className="text-sm font-semibold text-evniva-text">
                  November 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ProfileOverview;
