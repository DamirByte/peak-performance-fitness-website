import React, { useState } from 'react';
import { Award, Star, Calendar } from 'lucide-react';
import BookingModal from '../components/BookingModal';

const Trainers = () => {
  const [hoveredTrainer, setHoveredTrainer] = useState<number | null>(null);
  const [bookingModal, setBookingModal] = useState<{
    isOpen: boolean;
    trainerName: string;
  }>({
    isOpen: false,
    trainerName: ''
  });

  const trainers = [
    {
      name: 'Sarah Johnson',
      specialty: 'HIIT & CrossFit',
      experience: '8 Years',
      certifications: ['NASM-CPT', 'CrossFit L2', 'Nutrition Coach'],
      rating: 4.9,
      image: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      bio: 'Sarah specializes in high-intensity training and has helped over 500 clients achieve their fitness goals. Her energetic approach makes even the toughest workouts enjoyable.',
      availability: 'Mon, Wed, Fri'
    },
    {
      name: 'Michael Chen',
      specialty: 'Strength Training',
      experience: '12 Years',
      certifications: ['CSCS', 'USAW L1', 'FMS'],
      rating: 4.8,
      image: 'https://images.pexels.com/photos/3490348/pexels-photo-3490348.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      bio: 'Michael is a former Olympic weightlifter who brings precision and technique to strength training. He focuses on proper form and progressive overload for maximum results.',
      availability: 'Tue, Thu, Sat'
    },
    {
      name: 'Emma Rodriguez',
      specialty: 'Yoga & Pilates',
      experience: '10 Years',
      certifications: ['RYT-500', 'PMA-CPT', 'Meditation Teacher'],
      rating: 5.0,
      image: 'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      bio: 'Emma combines traditional yoga with modern movement science. Her classes focus on building strength, flexibility, and mindfulness for total body wellness.',
      availability: 'Mon, Wed, Sun'
    },
    {
      name: 'David Thompson',
      specialty: 'Boxing & MMA',
      experience: '15 Years',
      certifications: ['USA Boxing Certified', 'Krav Maga Instructor', 'CPR/AED'],
      rating: 4.9,
      image: 'https://images.pexels.com/photos/3768910/pexels-photo-3768910.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      bio: 'Former professional boxer turned fitness coach. David teaches proper boxing techniques while delivering incredible cardio workouts that build confidence and strength.',
      availability: 'Tue, Thu, Fri'
    },
    {
      name: 'Lisa Park',
      specialty: 'Dance Fitness',
      experience: '6 Years',
      certifications: ['Zumba Gold', 'Barre Above', 'Group Fitness'],
      rating: 4.7,
      image: 'https://images.pexels.com/photos/3768908/pexels-photo-3768908.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      bio: 'Lisa brings joy to fitness through dance. Her high-energy classes combine fun choreography with effective workouts that make you forget you\'re exercising.',
      availability: 'Mon, Wed, Sat'
    },
    {
      name: 'Marcus Williams',
      specialty: 'Rehabilitation & Recovery',
      experience: '11 Years',
      certifications: ['DPT', 'CSCS', 'Dry Needling Certified'],
      rating: 4.8,
      image: 'https://images.pexels.com/photos/3490363/pexels-photo-3490363.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      bio: 'Marcus is a licensed physical therapist who specializes in injury prevention and rehabilitation. He helps clients return to peak performance safely and effectively.',
      availability: 'Tue, Thu, Sun'
    }
  ];

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Meet Our Trainers</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our team of certified professionals brings years of experience and passion to help you achieve your fitness goals.
            Each trainer specializes in different areas to provide you with expert guidance.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 group shadow-xl hover:shadow-2xl hover:shadow-blue-500/20"
              onMouseEnter={() => setHoveredTrainer(index)}
              onMouseLeave={() => setHoveredTrainer(null)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent" />
                
                {/* Animated Bio Overlay */}
                <div className={`absolute inset-0 bg-gray-900/95 p-4 flex items-center justify-center transition-all duration-300 ${
                  hoveredTrainer === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                }`}>
                  <p className="text-white text-sm leading-relaxed text-center">
                    {trainer.bio}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-white group-hover:text-blue-500 transition-colors duration-300">
                    {trainer.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-yellow-400 font-semibold">{trainer.rating}</span>
                  </div>
                </div>

                <p className="text-orange-500 font-semibold mb-2">{trainer.specialty}</p>
                <p className="text-gray-400 text-sm mb-4">{trainer.experience} Experience</p>

                {/* Certifications */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Award className="h-4 w-4 text-green-400" />
                    <span className="text-gray-300 text-sm font-semibold">Certifications:</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {trainer.certifications.map((cert, certIndex) => (
                      <span
                        key={certIndex}
                        className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="h-4 w-4 text-blue-400" />
                    <span className="text-gray-300 text-sm font-semibold">Available:</span>
                  </div>
                  <span className="text-gray-400 text-sm">{trainer.availability}</span>
                </div>

                {/* Book Button */}
                <button 
                  onClick={() => setBookingModal({ isOpen: true, trainerName: trainer.name })}
                  className="w-full bg-gradient-to-r from-orange-500 to-blue-500 text-white py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
                >
                  Book Session
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-4">Personal Training Available</h2>
          <p className="text-gray-400 mb-6">
            Get one-on-one attention and customized workout plans tailored to your specific goals and fitness level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setBookingModal({ isOpen: true, trainerName: '' })}
              className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
            >
              Book Consultation
            </button>
            <button className="border border-blue-500 text-blue-500 px-8 py-3 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300">
              View Packages
            </button>
          </div>

          <BookingModal
            isOpen={bookingModal.isOpen}
            onClose={() => setBookingModal({ isOpen: false, trainerName: '' })}
            type="session"
            title={bookingModal.trainerName}
          />
        </div>
      </div>
    </div>
  );
};

export default Trainers;