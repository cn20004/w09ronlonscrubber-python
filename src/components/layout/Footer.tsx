import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';
import { brand, contact, social, company } from '@/lib/config';

const footerNavigation = {
  products: [
    { name: 'Industrial Scrubbers', href: '/products?category=scrubber' },
    { name: 'Industrial Sweepers', href: '/products?category=sweeper' },
    { name: 'Ride-on Machines', href: '/products?type=ride-on' },
    { name: 'Walk-behind Machines', href: '/products?type=walk-behind' },
    { name: 'Parts & Accessories', href: '/products?category=parts' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Factory', href: '/about#factory' },
    { name: 'Quality Control', href: '/about#quality' },
    { name: 'Certifications', href: '/about#certifications' },
    { name: 'Contact Us', href: '/contact' },
  ],
  support: [
    { name: 'Technical Support', href: '/support' },
    { name: 'User Manuals', href: '/manuals' },
    { name: 'Spare Parts', href: '/parts' },
    { name: 'Warranty', href: '/warranty' },
    { name: 'FAQ', href: '/faq' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-orange-600 flex items-center justify-center transform -skew-x-12">
                <span className="text-white font-black text-xl transform skew-x-12">R</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-bold text-white tracking-tight uppercase">{brand.name}</span>
                <span className="text-xs text-gray-400 tracking-wider uppercase">Machinery Co., Ltd.</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              Leading manufacturer of industrial floor cleaning equipment. Over {company.experience} years of experience 
              in providing high-quality floor scrubbers and sweepers for warehouses, factories, 
              and commercial facilities worldwide.
            </p>
            <div className="flex flex-col space-y-3">
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone className="h-5 w-5 text-orange-500" />
                <span>{contact.phone}</span>
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Mail className="h-5 w-5 text-orange-500" />
                <span>{contact.email}</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <span>{contact.address}</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              {footerNavigation.products.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {footerNavigation.support.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href={social.facebook} className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={social.twitter} className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href={social.linkedin} className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={social.youtube} className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
