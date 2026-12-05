import React from "react";

import ProfileOverview from "../../../components/user/account/ProfileOverview";
import ProfileInformationForm from "../../../components/user/account/ProfileInformationForm";

const Profile: React.FC = () => {
  return (
    <main className="min-h-screen bg-evniva-teal pt-20">
      <section className="min-h-162.5 bg-evniva-cream px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          {/* Profile Header */}
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-0.5 w-8 rounded-full bg-evniva-coral" />

              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-evniva-muted">
                My Account
              </p>
            </div>

            <h1 className="font-display text-3xl leading-tight text-evniva-text sm:text-4xl lg:text-5xl">
              My Profile
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-evniva-muted">
              Manage your personal information and keep your account details up
              to date.
            </p>
          </div>

          {/* Profile Content */}
          <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
            <ProfileOverview name="Your Name" email="yourname@email.com" />

            <ProfileInformationForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Profile;
