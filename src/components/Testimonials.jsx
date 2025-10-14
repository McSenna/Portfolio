import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "TechCorp",
      avatar: "👩‍💼",
      content: "Justin's attention to detail and clean code practices are exceptional. He delivered our project ahead of schedule with zero bugs.",
      rating: 5,
      project: "E-commerce Platform"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Senior Developer",
      company: "StartupXYZ",
      avatar: "👨‍💻",
      content: "Working with Justin was a pleasure. His React skills are top-notch and he always finds creative solutions to complex problems.",
      rating: 5,
      project: "React Dashboard"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "UI/UX Designer",
      company: "DesignStudio",
      avatar: "👩‍🎨",
      content: "Justin perfectly translated my designs into pixel-perfect code. His understanding of design principles is impressive.",
      rating: 5,
      project: "Portfolio Website"
    },
    {
      id: 4,
      name: "David Kim",
      role: "CTO",
      company: "InnovateLab",
      avatar: "👨‍🚀",
      content: "Justin's technical expertise and communication skills make him an invaluable team member. Highly recommended!",
      rating: 5,
      project: "Mobile App"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('testimonials');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isVisible, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-600'}>
        ⭐
      </span>
    ));
  };

  return (
    <section id="testimonials" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold thread-text mb-4">
            What People Say
          </h2>
          <p className="text-lg thread-text-secondary">
            Testimonials from clients and colleagues
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="relative">
          <div className="card-thread p-8 max-w-4xl mx-auto">
            <div className="flex items-start space-x-6">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl">
                  {testimonials[currentTestimonial].avatar}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Quote */}
                <div className="mb-6">
                  <div className="text-6xl text-twitter-primary/20 mb-4">"</div>
                  <p className="text-xl thread-text leading-relaxed italic">
                    {testimonials[currentTestimonial].content}
                  </p>
                  <div className="text-6xl text-twitter-primary/20 text-right mt-4">"</div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {renderStars(testimonials[currentTestimonial].rating)}
                </div>

                {/* Author Info */}
                <div className="border-t border-thread-border pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold thread-text">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="thread-text-secondary">
                        {testimonials[currentTestimonial].role} at {testimonials[currentTestimonial].company}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm thread-text-secondary">
                        Project: {testimonials[currentTestimonial].project}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-thread-secondary hover:bg-thread-hover border border-thread-border rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            >
              ←
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-thread-secondary hover:bg-thread-hover border border-thread-border rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            >
              →
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-twitter-primary scale-125'
                    : 'bg-thread-border hover:bg-thread-text-secondary'
                }`}
              />
            ))}
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`tweet-card p-6 cursor-pointer transition-all duration-300 ${
                index === currentTestimonial
                  ? 'border-twitter-primary bg-thread-hover'
                  : 'hover:border-twitter-primary/50'
              }`}
              onClick={() => setCurrentTestimonial(index)}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  {testimonial.avatar}
                </div>
                <h4 className="font-bold thread-text mb-2">{testimonial.name}</h4>
                <p className="text-sm thread-text-secondary mb-3">{testimonial.role}</p>
                <div className="flex justify-center space-x-1 mb-3">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-sm thread-text-secondary italic line-clamp-3">
                  "{testimonial.content}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
