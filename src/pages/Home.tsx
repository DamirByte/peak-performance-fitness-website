import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Users, Award, Clock } from 'lucide-react';
import BookingModal from '../components/BookingModal';

const Home = () => {
  const [bookingModal, setBookingModal] = useState(false);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/50" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-orange-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
            PEAK PERFORMANCE
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Transform your body, elevate your mind, and achieve the impossible with our world-class training programs
          </p>
          <button
            onClick={() => setBookingModal(true)}
            className="inline-flex items-center bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-orange-500/25"
          >
            Start Your Transformation Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose Peak Performance?</h2>
            <p className="text-xl text-gray-400">Experience the difference with our premium approach to fitness</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: 'High-Intensity Training',
                description: 'Push your limits with scientifically-designed workouts that maximize results'
              },
              {
                icon: Users,
                title: 'Expert Trainers',
                description: 'Learn from certified professionals with years of experience in fitness and nutrition'
              },
              {
                icon: Award,
                title: 'Premium Equipment',
                description: 'Train with state-of-the-art equipment in our modern, fully-equipped facility'
              },
              {
                icon: Clock,
                title: 'Flexible Schedule',
                description: 'Choose from over 100 classes per week designed to fit your busy lifestyle'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gray-900 p-6 rounded-lg hover:bg-gray-700 transition-all duration-300 group">
                <div className="bg-gradient-to-r from-orange-500 to-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-blue-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '5000+', label: 'Members' },
              { number: '50+', label: 'Expert Trainers' },
              { number: '100+', label: 'Classes per Week' },
              { number: '10+', label: 'Years of Excellence' }
            ].map((stat, index) => (
              <div key={index} className="text-white">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Life?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of members who have already achieved their fitness goals with Peak Performance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/classes"
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              View Classes
            </Link>
            <Link
              to="/contact"
              className="border border-orange-500 text-orange-500 px-8 py-3 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={bookingModal}
        onClose={() => setBookingModal(false)}
        type="membership"
        title="Premium"
        price={89}
      />
    </div>
  );
};

export default Home;