import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Dumbbell } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-orange-500 to-blue-500 p-2 rounded-lg">
                <Dumbbell className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">
                Peak Performance
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Transform your body, elevate your mind, and achieve peak performance with our world-class training programs and expert guidance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span className="text-gray-400 text-sm">
                  123 Fitness Avenue<br />
                  New York, NY 10001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-orange-500" />
                <span className="text-gray-400 text-sm">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-orange-500" />
                <span className="text-gray-400 text-sm">info@peakperformance.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Hours</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span>5AM - 11PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>6AM - 10PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>7AM - 9PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Peak Performance. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Developed by{' '}
            <a
              href="https://digitaltrace.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-500 hover:text-blue-500 transition-colors duration-300"
            >
              Digital Trace
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;