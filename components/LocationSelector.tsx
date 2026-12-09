"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, ChevronDown, Calendar, Clock, ExternalLink } from 'lucide-react';
import { GOOGLE_MAPS_HOURS_MESSAGE, LOCATION_LINKS } from '@/lib/location-links';
import { PRESTON_PHONE, getPhoneHref } from '@/lib/location-phone';

interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
  mapUrl: string;
  hoursUrl: string;
  businessUrl: string;
}

const locations: Location[] = [
  {
    id: 'riverside',
    name: 'Riverside & Uplands',
    address: '3681 Riverside Dr, Ottawa, ON K1V 1H7',
    phone: '(343) 588-3182',
    // Google Maps directions link so users can navigate without extra clicks.
    mapUrl: LOCATION_LINKS.riverside.directionsUrl,
    businessUrl: LOCATION_LINKS.riverside.businessUrl,
    hoursUrl: LOCATION_LINKS.riverside.hoursUrl
  },
  {
    id: 'preston',
    name: 'Downtown Ottawa - Preston',
    address: '153 Preston St, Ottawa, ON K1R 7P6',
    phone: PRESTON_PHONE,
    // Same direct directions link for the Preston location.
    mapUrl: LOCATION_LINKS.preston.directionsUrl,
    businessUrl: LOCATION_LINKS.preston.businessUrl,
    hoursUrl: LOCATION_LINKS.preston.hoursUrl
  }
];

export default function LocationSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCall = (phone: string) => {
    window.open(getPhoneHref(phone));
  };

  const handleDirections = (mapUrl: string) => {
    window.open(mapUrl, '_blank', 'noopener,noreferrer');
  };

  const handleBookAppointment = () => {
    // Redirect to bookings page
    window.location.href = '/bookings';
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Main Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white border-0 shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-[background-color,box-shadow] duration-200 px-6 py-3 font-semibold overflow-hidden"
      >
        <span className="relative z-10 flex items-center gap-2">
          Call Us
          <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-pink-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></div>
      </Button>

      {/* Keep all location actions reachable below the header on short screens. */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 z-50 animate-in slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-pink-500 to-pink-600 px-6 py-3">
            <h3 className="text-white font-semibold font-league-spartan text-lg">Visit Nimble Needle</h3>
            <p className="text-white/80 text-sm">Call us or get directions • Walk-ins welcome!</p>
          </div>

          {/* Locations */}
          <div className="px-4 py-2 space-y-2">
            {locations.map((location) => (
              <div key={location.id} className="group bg-gray-50/50 rounded-xl px-4 pt-3 pb-2 hover:bg-gray-100/50 transition-colors duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 font-montserrat">{location.name}</h4>
                    <button
                      type="button"
                      onClick={() => handleDirections(location.businessUrl)}
                      className="text-gray-600 text-sm flex items-center gap-1 mt-1 underline decoration-dotted underline-offset-4 hover:text-pink-600 transition-colors"
                    >
                      {/* Address taps open the corresponding verified business profile. */}
                      <MapPin className="h-3 w-3" />
                      <span>{location.address}</span>
                    </button>
                    <p className="text-gray-600 text-sm flex items-center gap-1 mt-1">
                      <Phone className="h-3 w-3" />
                      {location.phone}
                    </p>
                    <div className="text-gray-600 text-sm flex items-start gap-1 mt-1">
                      <Clock className="h-3 w-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <p>{GOOGLE_MAPS_HOURS_MESSAGE}</p>
                        <a
                          href={location.hoursUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center font-semibold text-pink-600 hover:text-pink-700 transition-colors"
                        >
                          View hours on Google Maps
                          <ExternalLink className="ml-1 h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-2">
                  <Button
                    onClick={() => handleCall(location.phone)}
                    size="sm"
                    // Alternative colors to consider:
                    // Teal: bg-teal-500 hover:bg-teal-600 (modern, fresh)
                    // Slate: bg-slate-600 hover:bg-slate-700 (professional, neutral)
                    // Amber: bg-amber-500 hover:bg-amber-600 (warm, friendly)
                    // Cyan: bg-cyan-500 hover:bg-cyan-600 (bright, energetic)
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-xs transition-all duration-200"
                  >
                    <Phone className="h-3 w-3 mr-1" />
                    {location.phone}
                  </Button>
                  <Button
                    onClick={() => handleDirections(location.mapUrl)}
                    size="sm"
                    variant="outline"
                    className="flex-1 border-gray-300 hover:bg-gray-100 text-gray-700 text-xs"
                  >
                    <MapPin className="h-3 w-3 mr-1" />
                    Our Locations
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Book Appointment CTA */}
          <div className="border-t border-gray-200/50 px-4 py-2">
            <Button
              onClick={handleBookAppointment}
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Book Your Appointment
            </Button>
          </div>
        </div>
      )}
    </div>
  );
} 
