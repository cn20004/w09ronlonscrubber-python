import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  CheckCircle, 
  Shield, 
  Truck, 
  Clock, 
  Award,
  Phone,
  ChevronRight,
  Wrench,
  Users,
  Globe
} from 'lucide-react';
import { products } from '@/lib/products';
import { contact, company, brand } from '@/lib/config';

const productCategories = [
  {
    name: 'Industrial Floor Scrubbers',
    description: 'High-performance floor scrubbing machines for deep cleaning',
    image: '/products/RONLON-94.webp',
    href: '/products?category=scrubber',
    features: ['Ride-on & Walk-behind', 'Deep Cleaning', 'Large Tank Capacity'],
  },
  {
    name: 'Industrial Floor Sweepers',
    description: 'Powerful sweeping solutions for warehouses and facilities',
    image: '/products/RONLON S750 Industrial Vacuum Sweepers.webp',
    href: '/products?category=sweeper',
    features: ['Dust-free operation', 'Large debris capacity', 'All surface types'],
  },
];

const whyChooseUs = [
  {
    icon: Award,
    title: '20+ Years Experience',
    description: 'Over two decades of expertise in industrial cleaning equipment manufacturing',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'ISO 9001 certified, CE certified, all machines tested before shipping',
  },
  {
    icon: Truck,
    title: 'Global Shipping',
    description: 'Fast and reliable worldwide delivery to over 80 countries',
  },
  {
    icon: Wrench,
    title: 'Full Technical Support',
    description: 'Comprehensive after-sales service with spare parts availability',
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Quick turnaround time with most models in stock ready to ship',
  },
  {
    icon: Globe,
    title: 'Worldwide Presence',
    description: 'Distributors and service centers across 5 continents',
  },
];

const testimonials = [
  {
    content: 'We have been using RONLON scrubbers for 5 years. The quality is excellent and the after-sales support is outstanding. Highly recommended for any industrial facility.',
    author: 'Michael Johnson',
    position: 'Facility Manager',
    company: 'Global Logistics Corp, USA',
  },
  {
    content: 'The ride-on sweeper we purchased has significantly improved our warehouse cleaning efficiency. Great value for money and very reliable.',
    author: 'Hans Mueller',
    position: 'Operations Director',
    company: 'Euro Warehousing GmbH, Germany',
  },
  {
    content: 'Professional team, quality products, and excellent customer service. RONLON has been our trusted partner for industrial cleaning equipment.',
    author: 'James Wilson',
    position: 'Purchasing Manager',
    company: 'Pacific Manufacturing Ltd, Australia',
  },
];

const stats = [
  { value: company.experience, label: 'Years Experience' },
  { value: company.countriesServed, label: 'Countries Served' },
  { value: `${products.length}+`, label: 'Product Models' },
  { value: '98%', label: 'Customer Satisfaction' },
];

export default function Home() {
  // Get featured products (first 8)
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/products/RONLON S750 Industrial Vacuum Sweepers.webp')] opacity-10 bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1">
                  Factory Direct • Wholesale Price
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Professional Industrial
                  <span className="text-orange-400 block">Floor Cleaning Equipment</span>
                </h1>
                <p className="text-xl text-blue-100 max-w-xl">
                  Leading manufacturer of industrial floor scrubbers and sweepers. 
                  High-quality cleaning solutions for warehouses, factories, and commercial facilities.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8">
                    View All Products ({products.length})
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-100 px-8 font-bold">
                    Get Free Quote
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-orange-400">{stat.value}</div>
                    <div className="text-sm text-blue-200">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="/products/RONLON S210 Automatic Industrial Ride On Electric Street Road Floor Sweeper Machine.webp"
                  alt="Industrial Floor Sweeper"
                  className="w-full h-auto"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">RONLON S210 Ride-on Sweeper</p>
                      <p className="text-sm text-gray-600">Best Seller • 15000 sqm/h</p>
                    </div>
                    <Badge className="bg-green-500">In Stock</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Product Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive range of industrial cleaning equipment to meet your specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {productCategories.map((category, index) => (
              <Link key={index} href={category.href} className="group">
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-gray-200 mb-4">{category.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {category.features.map((feature, idx) => (
                          <Badge key={idx} variant="secondary" className="bg-white/20 text-white border-0">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600">
                Top-rated industrial cleaning equipment trusted by professionals worldwide
              </p>
            </div>
            <Link href="/products">
              <Button variant="outline" className="mt-4 md:mt-0">
                View All {products.length} Products
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full group">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.badge && (
                      <Badge className="absolute top-3 right-3 bg-orange-500">
                        {product.badge}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {product.category === 'scrubber' ? 'Scrubber' : 'Sweeper'}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-900 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center text-blue-900 font-medium text-sm">
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose RONLON?
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Your trusted partner for industrial cleaning equipment with proven track record
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-blue-200">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/about">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by thousands of businesses worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-orange-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic">&ldquo;{testimonial.content}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.position}</p>
                    <p className="text-sm text-gray-500">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find the Right Cleaning Solution?
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              Get a free consultation and quote from our experts. We&apos;ll help you choose the perfect equipment for your needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8">
                  Request Free Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Us Now
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
