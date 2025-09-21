import React from 'react';
import { Target, Heart, Users, Trophy, ArrowRight } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from our equipment to our service, ensuring you get the best fitness experience possible.'
    },
    {
      icon: Heart,
      title: 'Wellness',
      description: 'Your complete wellness is our priority. We focus on physical fitness, mental health, and overall life balance.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe fitness is better together. Our supportive community motivates and inspires every member to reach their potential.'
    },
    {
      icon: Trophy,
      title: 'Results',
      description: 'We are committed to helping you achieve real, measurable results through proven methods and personalized attention.'
    }
  ];

  const milestones = [
    { year: '2014', event: 'Peak Performance Founded', description: 'Started with a vision to transform lives through fitness' },
    { year: '2016', event: 'First Expansion', description: 'Opened our second location due to overwhelming demand' },
    { year: '2018', event: '1000+ Members', description: 'Reached our first major membership milestone' },
    { year: '2020', event: 'Digital Innovation', description: 'Launched virtual training and mobile app during pandemic' },
    { year: '2022', event: 'Award Recognition', description: 'Named "Best Fitness Studio" by City Health Magazine' },
    { year: '2024', event: '5000+ Transformations', description: 'Celebrated 5000+ successful member transformations' }
  ];

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">About Peak Performance</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            For over a decade, we've been dedicated to helping people transform their lives through fitness. 
            Our mission is to provide a premium fitness experience that goes beyond just working out.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Peak Performance was born from a simple belief: everyone deserves access to world-class fitness facilities 
                and expert guidance. Founded in 2014 by former athletes and fitness enthusiasts, we set out to create 
                more than just another gym.
              </p>
              <p>
                We envisioned a place where cutting-edge equipment meets personalized attention, where every member 
                feels supported in their fitness journey, regardless of their starting point or goals. Today, we're 
                proud to have helped thousands of members achieve transformations they never thought possible.
              </p>
              <p>
                Our commitment to excellence has made us a leader in the fitness industry, but our greatest pride 
                comes from the success stories of our members – each one a testament to the power of dedication, 
                proper guidance, and community support.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
              alt="Gym interior"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent rounded-2xl" />
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-all duration-300 group">
                <div className="bg-gradient-to-r from-orange-500 to-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-blue-500 rounded-full" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors duration-300">
                      <div className="text-orange-500 font-bold text-lg mb-1">{milestone.year}</div>
                      <h3 className="text-white font-semibold mb-2">{milestone.event}</h3>
                      <p className="text-gray-400 text-sm">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full border-4 border-gray-900" />
                  </div>
                  <div className="w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-orange-500 to-blue-500 rounded-2xl p-12 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { number: '5000+', label: 'Active Members' },
              { number: '50+', label: 'Expert Trainers' },
              { number: '100+', label: 'Classes per Week' },
              { number: '10+', label: 'Years of Excellence' }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alex Rivera',
                role: 'Founder & CEO',
                image: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
                bio: 'Former Olympic athlete with 15+ years in fitness industry leadership.'
              },
              {
                name: 'Jessica Kim',
                role: 'Head of Training',
                image: 'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
                bio: 'Master trainer with expertise in program development and coach education.'
              },
              {
                name: 'Marcus Johnson',
                role: 'Operations Director',
                image: 'https://images.pexels.com/photos/3490348/pexels-photo-3490348.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
                bio: 'Business operations expert focused on member experience and growth.'
              }
            ].map((leader, index) => (
              <div key={index} className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src={leader.image} alt={leader.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{leader.name}</h3>
                  <p className="text-orange-500 font-semibold mb-3">{leader.role}</p>
                  <p className="text-gray-400 text-sm">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gray-800 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-gray-400 mb-8">
            Join our community and experience the Peak Performance difference for yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 flex items-center justify-center space-x-2">
              <span>Schedule a Tour</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button className="border border-blue-500 text-blue-500 px-8 py-3 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300">
              View Membership Options
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;