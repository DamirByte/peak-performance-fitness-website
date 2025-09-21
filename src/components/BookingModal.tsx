import React, { useState } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, CreditCard } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'class' | 'session' | 'membership';
  title?: string;
  price?: number;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, type, title, price }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    trainer: '',
    plan: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    billingAddress: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Simulate booking completion
      alert(`${type === 'class' ? 'Class' : type === 'session' ? 'Session' : 'Membership'} booked successfully!`);
      onClose();
      setStep(1);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        trainer: '',
        plan: '',
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        billingAddress: ''
      });
    }
  };

  if (!isOpen) return null;

  const getModalTitle = () => {
    switch (type) {
      case 'class':
        return `Book ${title || 'Class'}`;
      case 'session':
        return 'Book Personal Training Session';
      case 'membership':
        return `Join ${title || 'Membership'}`;
      default:
        return 'Book Now';
    }
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="your.email@example.com"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number *</label>
        <input
          type="tel"
          name="phone"
          required
          value={formData.phone}
          onChange={handleInputChange}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          placeholder="(555) 123-4567"
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-4">
        {type === 'membership' ? 'Plan Selection' : 'Schedule Details'}
      </h3>
      
      {type === 'membership' ? (
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Select Plan</label>
          <select
            name="plan"
            required
            value={formData.plan}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="">Choose a plan</option>
            <option value="basic">Basic - $49/month</option>
            <option value="premium">Premium - $89/month</option>
            <option value="elite">Elite - $149/month</option>
          </select>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Date *</label>
              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Time *</label>
              <select
                name="time"
                required
                value={formData.time}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select time</option>
                <option value="6:00 AM">6:00 AM</option>
                <option value="7:00 AM">7:00 AM</option>
                <option value="8:00 AM">8:00 AM</option>
                <option value="9:00 AM">9:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="5:00 PM">5:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
                <option value="7:00 PM">7:00 PM</option>
              </select>
            </div>
          </div>
          
          {type === 'session' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Trainer</label>
              <select
                name="trainer"
                value={formData.trainer}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Any available trainer</option>
                <option value="sarah">Sarah Johnson - HIIT & CrossFit</option>
                <option value="michael">Michael Chen - Strength Training</option>
                <option value="emma">Emma Rodriguez - Yoga & Pilates</option>
                <option value="david">David Thompson - Boxing & MMA</option>
                <option value="lisa">Lisa Park - Dance Fitness</option>
                <option value="marcus">Marcus Williams - Rehabilitation</option>
              </select>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-4">Payment Information</h3>
      <div className="bg-gray-700 p-4 rounded-lg mb-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-300">
            {type === 'class' ? `${title} Class` : type === 'session' ? 'Personal Training Session' : `${formData.plan} Membership`}
          </span>
          <span className="text-white font-semibold">
            ${type === 'class' ? '25' : type === 'session' ? '75' : price || '89'}
          </span>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Card Number *</label>
        <input
          type="text"
          name="cardNumber"
          required
          value={formData.cardNumber}
          onChange={handleInputChange}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          placeholder="1234 5678 9012 3456"
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Expiry Date *</label>
          <input
            type="text"
            name="expiryDate"
            required
            value={formData.expiryDate}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="MM/YY"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">CVV *</label>
          <input
            type="text"
            name="cvv"
            required
            value={formData.cvv}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="123"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">{getModalTitle()}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-300"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    step >= stepNumber
                      ? 'bg-gradient-to-r from-orange-500 to-blue-500 text-white'
                      : 'bg-gray-700 text-gray-400'
                  }`}
                >
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      step > stepNumber ? 'bg-gradient-to-r from-orange-500 to-blue-500' : 'bg-gray-700'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:border-orange-500 hover:text-white transition-all duration-300"
                >
                  Previous
                </button>
              )}
              <button
                type="submit"
                className="ml-auto bg-gradient-to-r from-orange-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
              >
                {step === 3 ? 'Complete Booking' : 'Next Step'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;