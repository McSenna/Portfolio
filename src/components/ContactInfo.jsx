const ContactInfo = ({ contactDetails, socialLinks }) => {
    return (
      <div className="space-y-8">
        {contactDetails.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="text-2xl">{item.icon}</div>
            <div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p>{item.content}</p>
            </div>
          </div>
        ))}
        <div className="flex gap-4 pt-4">
          {socialLinks.map((platform) => (
            <a
              key={platform}
              href="#"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded transition-all duration-300"
            >
              {platform}
            </a>
          ))}
        </div>
      </div>
    );
  };
  
  export default ContactInfo;