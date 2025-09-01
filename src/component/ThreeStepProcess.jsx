import React from 'react';

const steps = [
  {
    title: 'Give Us a Call',
    text: 'Give us a call, book online or speak to one of our friendly advisers through live chat about the issues you’re having. It’s simple, free and takes 60 seconds.',
    image: 'https://csjroofing.com/wp-content/uploads/2025/04/csj._stp_one.png',
  },
  {
    title: 'We Survey & Quote',
    text: 'No salesmen involved, no hidden charges! A friendly surveyor visits your property or arranges a video call to give you a fixed-price promise.',
    image: 'https://csjroofing.com/wp-content/uploads/2025/04/csj._stp_two.png',
  },
  {
    title: 'We Install',
    text: 'Relax! We’ll arrive on time! All our roofers are fully qualified, carefully vetted and we offer unbeatable guarantees.',
    image: 'https://csjroofing.com/wp-content/uploads/2025/04/csj._stp_three.png',
  },
];

const ThreeStepProcess = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 text-center">
      <h2 className="text-3xl font-bold mb-8">
        Get the Answer You Want in Just Three Simple Steps
      </h2>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img src={step.image} alt={step.title} className="w-40 h-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
            <p className="text-gray-600 text-sm">{step.text}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <a
          href="/quote/"
          className="bg-blue-600 text-white font-semibold px-6 py-3 rounded hover:bg-blue-700 transition"
        >
          Get a Free Quote
        </a>
        <a
          href="/contact-us/"
          className="bg-gray-200 text-gray-800 font-semibold px-6 py-3 rounded hover:bg-gray-300 transition"
        >
          Speak to Our Experts
        </a>
      </div>
    </div>
  );
};

export default ThreeStepProcess;
