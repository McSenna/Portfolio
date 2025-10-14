import React from 'react';

const ContactInfo = ({ contactDetails, socialLinks }) => {
  const socialPlatforms = [
    { name: 'GitHub', icon: '🐙', url: '#', color: 'from-gray-600 to-gray-800' },
    { name: 'LinkedIn', icon: '💼', url: '#', color: 'from-blue-600 to-blue-800' },
    { name: 'Twitter', icon: '🐦', url: '#', color: 'from-sky-400 to-sky-600' },
    { name: 'Email', icon: '📧', url: 'mailto:catc.valladolid@gmail.com', color: 'from-red-500 to-pink-500' }
  ];

  return (
    <div className="space-y-8">
      {/* Contact Details */}
      {contactDetails.map((item, index) => (
        <div key={index} className="group">
          <div className="card-modern p-6 hover:scale-105 transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors duration-300">
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Social Links */}
      <div className="pt-4">
        <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-200">
          Connect with me
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {socialPlatforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              className="group relative overflow-hidden rounded-2xl p-4 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl group-hover:scale-110 transition-transform duration-300">
                  {platform.icon}
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {platform.name}
                </span>
              </div>
              <div className={`absolute inset-0 bg-gradient-to-r ${platform.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
            </a>
          ))}
        </div>
      </div>

      {/* Quick Contact */}
      <div className="card-modern p-6">
        <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">
          Quick Response
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          I typically respond within 24 hours. For urgent matters, feel free to call or text.
        </p>
        <div className="flex gap-3">
          <a
            href="tel:+639810430593"
            className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium rounded-full text-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            📞 Call Now
          </a>
          <a
            href="mailto:catc.valladolid@gmail.com"
            className="flex-1 px-4 py-2 border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-medium rounded-full text-center transition-all duration-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-slate-900"
          >
            ✉️ Email
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;