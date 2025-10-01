import React from 'react';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';

const Contact = () => {
  const contactDetails = [
    { icon: '📧', title: 'Email', content: 'catc.valladolid@example.com' },
    { icon: '📱', title: 'Phone', content: '0981 - 043 - 0593' },
    { icon: '📍', title: 'Location', content: 'Brgy 56 Taysan Legazpi City' }
  ];

  const socialLinks = ['GitHub', 'LinkedIn', 'Twitter'];

  return (
    <section id="contact" className="py-20 px-6 bg-slate-100 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 relative">
          Contact Me
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mt-4"></span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ContactInfo contactDetails={contactDetails} socialLinks={socialLinks} />
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;