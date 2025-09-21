import React from 'react';
import { useState } from 'react';
import { Check, X, Star, Zap } from 'lucide-react';
import BookingModal from '../components/BookingModal';

const Membership = () => {
  const [bookingModal, setBookingModal] = useState<{
    isOpen: boolean;
    planName: string;
    planPrice: number;
  }>({
    isOpen: false,
    planName: '',
    planPrice: 0
  });

  const plans = [
    {
      name: 'Basic',
      price: 49,
      period: 'month',
      description: 'Perfect for getting started on your fitness journey',
      features: [
        'Unlimited gym access',
        'Basic fitness assessment',
        '2 group classes per week',
        'Locker room access',
        'Mobile app access'
      ],
      notIncluded: [
        'Personal training',
        'Nutrition consultation',
        'Guest privileges',
        'Premium classes'
      ],
      popular: false,
      color: 'from-gray-600 to-gray-700'
    },
    {
      name: 'Premium',
      price: 89,
      period: 'month',
      description: 'The most popular choice for serious fitness enthusiasts',
      features: [
        'Unlimited gym access',
        'Comprehensive fitness assessment',
        'Unlimited group classes',
        'Locker room & towel service',
        'Mobile app with workout tracking',
        '2 personal training sessions/month',
        'Nutrition consultation',
        '2 guest passes per month'
      ],
      notIncluded: [
        'Premium spa access',
        'Priority booking'
      ],
      popular: true,
      color: 'from-orange-500 to-blue-500'
    },
    {
      name: 'Elite',
      price: 149,
      period: 'month',
      description: 'The ultimate fitness experience with all premium features',
      features: [
        'Unlimited gym access',
        'Comprehensive fitness & body composition analysis',
        'Unlimited group classes + premium classes',
        'Luxury locker room & spa access',
        'Mobile app with advanced analytics',
        '4 personal training sessions/month',
        'Monthly nutrition consultation',
        'Unlimited guest privileges',
        'Priority class booking',
        'Supplement discounts',
        'Recovery services access'
      ],
      notIncluded: [],
      popular: false,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Membership Plans</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose the perfect plan to match your fitness goals and lifestyle. 
            All memberships include our state-of-the-art facilities and expert guidance.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-gray-800 rounded-2xl p-8 hover:scale-105 transition-all duration-300 shadow-xl ${
                plan.popular ? 'ring-2 ring-orange-500 shadow-2xl shadow-orange-500/20' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="h-4 w-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400 text-lg">/{plan.period}</span>
                </div>
                <button
                  onClick={() => setBookingModal({ 
                    isOpen: true, 
                    planName: plan.name, 
                    planPrice: plan.price 
                  })}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 cursor-pointer ${
                    plan.popular
                      ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white hover:scale-105'
                      : 'border border-gray-600 text-gray-300 hover:border-orange-500 hover:text-white'
                  }`}
                >
                  Get Started
                </button>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <h4 className="font-semibold text-white flex items-center space-x-2">
                  <Check className="h-4 w-4 text-green-400" />
                  <span>Included Features:</span>
                </h4>
                <ul className="space-y-2">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Not Included */}
                {plan.notIncluded.length > 0 && (
                  <div className="pt-4 border-t border-gray-700">
                    <h4 className="font-semibold text-gray-400 flex items-center space-x-2 mb-2">
                      <X className="h-4 w-4" />
                      <span>Not Included:</span>
                    </h4>
                    <ul className="space-y-1">
                      {plan.notIncluded.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-2">
                          <X className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-500 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">All Memberships Include</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🏋️‍♂️',
                title: 'State-of-the-Art Equipment',
                description: 'Latest fitness technology and equipment'
              },
              {
                icon: '🏊‍♀️',
                title: 'Pool & Spa Access',
                description: 'Relaxation and recovery facilities'
              },
              {
                icon: '🅿️',
                title: 'Free Parking',
                description: 'Convenient parking for all members'
              },
              {
                icon: '📱',
                title: 'Mobile App',
                description: 'Track workouts and book classes'
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="text-white font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-800 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: 'Can I cancel my membership anytime?',
                answer: 'Yes, all memberships can be cancelled with 30 days notice. No cancellation fees apply.'
              },
              {
                question: 'Is there a joining fee?',
                answer: 'New members pay a one-time joining fee of $50, which includes your membership setup and welcome package.'
              },
              {
                question: 'Can I freeze my membership?',
                answer: 'Yes, you can freeze your membership for up to 3 months per year for medical or travel reasons.'
              },
              {
                question: 'What are the peak hours?',
                answer: 'Peak hours are 5:30-9:30 AM and 4:30-8:30 PM on weekdays. Off-peak times offer less crowded facilities.'
              }
            ].map((faq, index) => (
              <div key={index}>
                <h3 className="text-white font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-400 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Life?</h2>
          <p className="text-gray-400 mb-8">
            Join Peak Performance today and take the first step towards achieving your fitness goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setBookingModal({ 
                isOpen: true, 
                planName: 'Premium', 
                planPrice: 89 
              })}
              className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 flex items-center justify-center space-x-2"
            >
              <Zap className="h-5 w-5" />
              <span>Start Free Trial</span>
            </button>
            <button className="border border-blue-500 text-blue-500 px-8 py-3 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300">
              Schedule Tour
            </button>
          </div>
        </div>

        <BookingModal
          isOpen={bookingModal.isOpen}
          onClose={() => setBookingModal({ isOpen: false, planName: '', planPrice: 0 })}
          type="membership"
          title={bookingModal.planName}
          price={bookingModal.planPrice}
        />
      </div>
    </div>
  );
};

export default Membership;