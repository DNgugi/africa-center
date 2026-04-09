import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, YoutubeIcon, LinkedinIcon, Mail } from 'lucide-react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <p className="text-gray-300 mb-4">
              Africa Center Hong Kong is a platform & creative hub that fosters
              value-creating interactions between African and non-African
              communities in Asia.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/africacenterhk/" aria-label="Facebook" className="text-gray-300 hover:text-white">
                <FacebookIcon size={20} />
              </a>
              <a href="https://www.instagram.com/africacenterhk/" aria-label="Instagram" className="text-gray-300 hover:text-white">
                <InstagramIcon size={20} />
              </a>
              <a href="https://www.youtube.com/channel/UChqRCGRu8yYoNfdZ7vfhARA/" aria-label="YouTube" className="text-gray-300 hover:text-white">
                <YoutubeIcon size={20} />
              </a>
              <a href="https://www.linkedin.com/company/africa-center-hong-kong/" aria-label="LinkedIn" className="text-gray-300 hover:text-white">
                <LinkedinIcon size={20} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Programs</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/service-learning-program" className="text-gray-300 hover:text-white transition-colors">
                  Service Learning
                </Link>
              </li>
              <li>
                <Link to="/african-cultural-immersion" className="text-gray-300 hover:text-white transition-colors">
                  African Cultural Immersion
                </Link>
              </li>
              <li>
                <Link to="/field-trips" className="text-gray-300 hover:text-white transition-colors">
                  Field Trips
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Values</h3>
            <ul className="space-y-2">
              <li className="text-gray-300">Diversity</li>
              <li className="text-gray-300">Curiosity</li>
              <li className="text-gray-300">Empathy</li>
              <li className="text-gray-300">Dignity</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <address className="text-gray-300 not-italic mb-4">
              <p className="mb-2">Africa Center Hong Kong</p>
              <p className="mb-2">8/F, Breakthrough Centre</p>
              <p className="mb-2">191 Woosung Street, Jordan</p>
              <p className="mb-2">Hong Kong</p>
              <p className="mb-2">
                <a href="mailto:africacenter.hongkong@gmail.com" className="hover:text-blue-300">
                  africacenter.hongkong@gmail.com
                </a>
              </p>
              <p>
                <a href="https://wa.me/85292606185" className="hover:text-blue-300">
                  +852 9260 6185
                </a>
              </p>
            </address>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>
            &copy; {currentYear} Africa Center Hong Kong. All rights reserved.
          </p>
          <div className="mt-2">
            <a href="http://eepurl.com/hzp9Sr" className="text-gray-400 hover:text-white mx-2">
              Newsletter
            </a>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSeM5nCKkUe3oFPz4F4A7fcVpsmg_S227SZJwlPcf90TmhSX2w/viewform?usp=sf_link" className="text-gray-400 hover:text-white mx-2">
              Feedback
            </a>
          </div>
        </div>
      </div>
    </footer>;
}