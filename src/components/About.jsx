import React from 'react';

const About = ({ profileImage }) => {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 relative">
          About Me
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mt-4"></span>
        </h2>
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1">
            <p className="text-lg mb-6">
              Hello! I'm Justin, a passionate front-end developer .
            </p>
            <p className="text-lg mb-6">
              I enjoy solving complex problems and turning ideas into reality through elegant code. When I'm not coding, you can find me at my House, reading tech blogs, or experimenting with new web technologies.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div>
                <strong>Name:</strong> Justin Valladolid
              </div>
              <div>
                <strong>Email:</strong> catc.valladolid@gmail.com
              </div>
              <div>
                <strong>Location:</strong> Brgy 56 Taysan, Legazpi City, Albay
              </div>
              <div>
                <a
                  href="#"
                  className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="w-64 h-64 rounded-full bg-gradient-to-r from-red-500 to-purple-500 shadow-xl">
                <img src={profileImage} alt="Justin Valladolid" className="w-full h-full object-cover rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;