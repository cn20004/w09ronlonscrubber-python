'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Phone, Mail, X } from 'lucide-react';
import { brand, contact } from '@/lib/config';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-orange-400 transition-colors">
              <Phone className="h-4 w-4 text-orange-500" />
              <span>{contact.phone}</span>
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-orange-400 transition-colors hidden sm:flex">
              <Mail className="h-4 w-4 text-orange-500" />
              <span>{contact.email}</span>
            </a>
          </div>
          <div className="text-xs">
            Professional Industrial Cleaning Equipment Manufacturer
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-orange-600 flex items-center justify-center transform -skew-x-12">
              <span className="text-white font-black text-lg transform skew-x-12">R</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold text-gray-900 tracking-tight uppercase">{brand.name}</span>
              <span className="text-[10px] font-medium text-gray-500 tracking-wider uppercase">Machinery Co., Ltd.</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              Get Quote
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-80">
              <div className="flex flex-col space-y-6 mt-8">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-orange-600 flex items-center justify-center transform -skew-x-12">
                    <span className="text-white font-black text-lg transform skew-x-12">R</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{brand.name}</span>
                </div>
                <nav className="flex flex-col space-y-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium text-gray-700 hover:text-orange-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
                <Button className="bg-orange-600 hover:bg-orange-700 text-white w-full">
                  Get Quote
                </Button>
                <div className="flex flex-col space-y-2 text-sm text-gray-600 pt-4 border-t">
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{contact.phone}</span>
                  </a>
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{contact.email}</span>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
