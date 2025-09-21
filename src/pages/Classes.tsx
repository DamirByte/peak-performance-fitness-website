import React from 'react';
import { useState } from 'react';
import { Clock, Users, Flame } from 'lucide-react';
import BookingModal from '../components/BookingModal';

const Classes = () => {
  const [bookingModal, setBookingModal] = useState<{
    isOpen: boolean;
    className: string;
  }>({
    isOpen: false,
    className: ''
  });

  const classes = [
    {
      name: 'HIIT Bootcamp',
      description: 'High-intensity interval training that burns maximum calories and builds strength.',
      duration: '45 min',
      capacity: '20',
      intensity: 'High',
      image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      schedule: ['Mon 6AM', 'Wed 7PM', 'Fri 6AM']
    },
    {
      name: 'Yoga Flow',
      description: 'Dynamic vinyasa sequences that improve flexibility, strength, and mental clarity.',
      duration: '60 min',
      capacity: '15',
      intensity: 'Low',
      image: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      schedule: ['Tue 9AM', 'Thu 6PM', 'Sat 8AM']
    },
    {
      name: 'Strength Training',
      description: 'Build lean muscle and increase power with progressive weight training programs.',
      duration: '50 min',
      capacity: '12',
      intensity: 'Medium',
      image: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      schedule: ['Mon 5PM', 'Wed 6AM', 'Fri 7PM']
    },
    {
      name: 'CrossFit',
      description: 'Constantly varied functional movements performed at high intensity.',
      duration: '60 min',
      capacity: '16',
      intensity: 'High',
      image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      schedule: ['Tue 6PM', 'Thu 6AM', 'Sat 9AM']
    },
    {
      name: 'Pilates Core',
      description: 'Strengthen your core and improve posture with precise, controlled movements.',
      duration: '45 min',
      capacity: '18',
      intensity: 'Low',
      image: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      schedule: ['Mon 8AM', 'Wed 12PM', 'Fri 5PM']
    },
    {
      name: 'Boxing Fitness',
      description: 'Punch your way to peak fitness with high-energy boxing workouts.',
      duration: '50 min',
      capacity: '14',
      intensity: 'High',
      image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      schedule: ['Tue 7AM', 'Thu 7PM', 'Sat 10AM']
    }
  ];

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'High': return 'text-red-400';
      case 'Medium': return 'text-orange-400';
      case 'Low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Our Classes</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover a wide range of expertly designed classes that cater to every fitness level and goal.
            From high-intensity training to mindful movement, find your perfect workout.
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 group shadow-xl hover:shadow-2xl hover:shadow-orange-500/20"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={classItem.image}
                  alt={classItem.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300">
                  {classItem.name}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {classItem.description}
                </p>

                {/* Class Details */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-orange-500" />
                    <span className="text-gray-300">{classItem.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-gray-300">{classItem.capacity} spots</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Flame className={`h-4 w-4 ${getIntensityColor(classItem.intensity)}`} />
                    <span className={getIntensityColor(classItem.intensity)}>{classItem.intensity}</span>
                  </div>
                </div>

                {/* Schedule */}
                <div className="border-t border-gray-700 pt-4">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Schedule:</h4>
                  <div className="flex flex-wrap gap-2">
                    {classItem.schedule.map((time, timeIndex) => (
                      <span
                        key={timeIndex}
                        className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Book Button */}
                <button 
                  onClick={() => setBookingModal({ isOpen: true, className: classItem.name })}
                  className="w-full mt-4 bg-gradient-to-r from-orange-500 to-blue-500 text-white py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
                >
                  Book Class
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-gray-400 mb-6">
            Book your first class today and take the first step towards your fitness transformation.
          </p>
          <button className="bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
            Get Membership
          </button>
        </div>

        <BookingModal
          isOpen={bookingModal.isOpen}
          onClose={() => setBookingModal({ isOpen: false, className: '' })}
          type="class"
          title={bookingModal.className}
        />
      </div>
    </div>
  );
};

export default Classes;