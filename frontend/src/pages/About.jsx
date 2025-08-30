import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 min-h-screen">
      
      {/* Hero Banner */}
      <div className="relative h-[400px] bg-cover bg-center flex items-center justify-center overflow-hidden">
        <img src={assets.about_img} alt="Hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-white text-center px-4">
          <h1 className="text-5xl font-extrabold drop-shadow-md">Harsh Wardrobe</h1>
          <p className="mt-4 text-xl">Where Style Meets Confidence.</p>
        </div>
      </div>

      {/* About Content */}
      <div className="max-w-7xl mx-auto py-16 px-6 space-y-20">
        
        {/* Intro */}
        <section className="text-center">
          <h2 className="text-4xl font-bold text-purple-700">Welcome to Harsh Wardrobe</h2>
          <p className="mt-4 text-lg text-gray-700 max-w-3xl mx-auto">
            Discover fashion that empowers you. At <span className="font-semibold text-purple-600">Harsh Wardrobe</span>, we curate high-quality, trend-forward styles that help you look and feel your best — without breaking the bank.
          </p>
        </section>

        {/* Features */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { icon: "🛍️", title: "Stylish Variety", desc: "Men’s & Women’s collections designed for every vibe — casual, classy, or bold." },
            { icon: "🚚", title: "Fast Delivery", desc: "Your favorite fits delivered quickly and reliably, wherever you are." },
            { icon: "💬", title: "24/7 Support", desc: "Need help? Our support team is here for you any time, any day." }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-purple-300 transition duration-300">
              <h3 className="text-xl font-semibold text-purple-800 mb-3">{feature.icon} {feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </section>

        {/* Customer Testimonials */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-purple-700 mb-6">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: "Everything I ordered was top quality and delivered on time!", name: "Ashish Singh" },
              { quote: "Affordable and trendy — exactly what I was looking for.", name: "Patel Gaurav" },
              { quote: "My go-to store now. Highly recommend Harsh Wardrobe!", name: "Sharma Pratik" },
              { quote: "Great experience, top-notch service and stylish clothes.", name: "Parthvi Mehta" },
              { quote: "I love the collections — always something new and exciting!", name: "Kanojiya Shailendra" },
              { quote: "Super fast delivery and amazing quality!", name: "Sharma Shivani" },
            ].map((review, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                <p className="text-gray-700 italic">"{review.quote}"</p>
                <p className="mt-4 font-semibold text-purple-600">— {review.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Creator Info */}
        <section className="text-center mt-12">
          <p className="text-lg text-gray-600">Proudly made with ❤️ by</p>
          <h3 className="text-2xl font-bold text-purple-700 mt-2">Harsh Sharma</h3>
          <p className="text-sm text-gray-500 mt-1">Founder & Designer</p>
        </section>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link to="/Collection">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white text-lg font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
              Start Shopping Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
