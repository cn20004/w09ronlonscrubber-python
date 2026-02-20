import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Award, 
  Users, 
  Globe, 
  Factory, 
  Shield, 
  Target,
  CheckCircle,
  ArrowRight,
  History,
  Lightbulb,
  HeartHandshake
} from 'lucide-react';
import { contact, company } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about RONLON Machinery - ${company.experience} years of experience in manufacturing industrial floor scrubbers and sweepers. ISO certified, global presence, quality guaranteed.`,
};

const milestones = [
  { year: '2003', event: 'Company founded in Jinhua, Zhejiang' },
  { year: '2008', event: 'First export to European market' },
  { year: '2012', event: 'ISO 9001 certification achieved' },
  { year: '2015', event: 'New factory expansion completed' },
  { year: '2018', event: 'Reached 50+ countries served' },
  { year: '2021', event: 'Launched new R&D center' },
  { year: '2023', event: '50,000th machine sold' },
];

const values = [
  {
    icon: Target,
    title: 'Quality First',
    description: 'We never compromise on quality. Every machine undergoes rigorous testing before leaving our factory.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Continuous investment in R&D to bring you the latest cleaning technology and efficiency improvements.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Focus',
    description: 'Your success is our success. We work closely with customers to understand and meet their unique needs.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'With distributors worldwide, we provide local support and service wherever you are.',
  },
];

const certifications = [
  { name: 'ISO 9001:2015', description: 'Quality Management System' },
  { name: 'CE Certification', description: 'European Safety Standards' },
  { name: 'UL Listed', description: 'North American Safety Certification' },
  { name: 'SGS Certified', description: 'Third-Party Quality Verification' },
];

const stats = [
  { icon: History, value: company.experience, label: 'Years Experience' },
  { icon: Users, value: company.employees, label: 'Employees' },
  { icon: Globe, value: company.countriesServed, label: 'Countries Served' },
  { icon: Factory, value: company.machinesSold, label: 'Machines Sold' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="bg-orange-500 mb-4">About RONLON</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Leading Manufacturer of Industrial Cleaning Equipment
            </h1>
            <p className="text-xl text-blue-200">
              For over 20 years, we have been dedicated to providing high-quality floor cleaning 
              solutions to businesses worldwide. Our commitment to innovation, quality, and customer 
              service has made us a trusted partner for industrial facilities around the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="h-10 w-10 mx-auto text-orange-500 mb-4" />
                <div className="text-4xl font-bold text-blue-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2003 in Jinhua City, Zhejiang Province, RONLON Machinery 
                  began with a simple mission: to make industrial cleaning more efficient and 
                  affordable for businesses of all sizes.
                </p>
                <p>
                  What started as a small workshop has grown into a modern 50,000 square meter 
                  manufacturing facility, equipped with state-of-the-art production lines and 
                  staffed by over 200 dedicated professionals.
                </p>
                <p>
                  Today, we are proud to serve customers in over 80 countries, from small businesses 
                  to Fortune 500 companies. Our machines are trusted in warehouses, factories, 
                  shopping malls, airports, and countless other facilities worldwide.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2ccae6645?w=800&h=600&fit=crop"
                alt="Manufacturing Facility"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-bold">20+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Key milestones in our growth story
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200 hidden md:block"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <Card className="inline-block">
                      <CardContent className="p-4">
                        <div className="text-2xl font-bold text-orange-500 mb-1">{milestone.year}</div>
                        <div className="text-gray-700">{milestone.event}</div>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="hidden md:block w-4 h-4 bg-blue-900 rounded-full z-10"></div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-blue-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Section */}
      <section id="factory" className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Manufacturing Facility
              </h2>
              <p className="text-xl text-blue-200 mb-6">
                State-of-the-art production capabilities ensuring consistent quality
              </p>
              <ul className="space-y-4">
                {[
                  '50,000 sqm modern manufacturing facility',
                  'Advanced CNC machining centers',
                  'Automated assembly lines',
                  'In-house testing laboratory',
                  'Dedicated R&D center',
                  'ISO 9001 certified processes',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-orange-400 flex-shrink-0" />
                    <span className="text-blue-100">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2ccae6645?w=400&h=300&fit=crop"
                alt="Factory"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1565043666157-54e6aa6e3e99?w=400&h=300&fit=crop"
                alt="Production Line"
                className="rounded-lg shadow-lg mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop"
                alt="Testing Facility"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1565043666157-54e6aa6e3e99?w=400&h=300&fit=crop"
                alt="Quality Control"
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Certifications */}
      <section id="quality" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quality & Certifications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our commitment to quality is backed by internationally recognized certifications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-blue-900" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h3>
                <p className="text-sm text-gray-600">{cert.description}</p>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-gray-50 rounded-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Quality Control Process</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { step: '01', title: 'Raw Material Inspection' },
                { step: '02', title: 'In-Process Testing' },
                { step: '03', title: 'Final Assembly Check' },
                { step: '04', title: 'Pre-Shipment Testing' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-2">{item.step}</div>
                  <div className="text-gray-700">{item.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-3xl mx-auto">
            Contact our team to learn more about our products and how we can help your business
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/products">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8">
                View Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
