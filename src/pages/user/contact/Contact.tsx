import React from "react";

import ContactHero from "../../../components/user/contact/ContactHero";
import ContactForm from "../../../components/user/contact/ContactForm";
import ContactFAQ from "../../../components/user/contact/ContactFAQ";

const Contact: React.FC = () => {
  return (
    <main className="min-h-screen bg-evniva-cream">
      <ContactHero />
      <ContactForm />
      <ContactFAQ />
    </main>
  );
};

export default Contact;
