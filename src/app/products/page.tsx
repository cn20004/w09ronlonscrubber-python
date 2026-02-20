import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, Filter, Grid, List } from 'lucide-react';
import { products } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Industrial Floor Scrubbers & Sweepers',
  description: 'Browse our complete range of industrial floor scrubbers and sweepers. Ride-on and walk-behind models for warehouses, factories, and commercial facilities.',
};

const categories = [
  { value: 'all', label: 'All Products' },
  { value: 'scrubber', label: 'Floor Scrubbers' },
  { value: 'sweeper', label: 'Floor Sweepers' },
];

const types = [
  { value: 'all', label: 'All Types' },
  { value: 'ride-on', label: 'Ride-on' },
  { value: 'walk-behind', label: 'Walk-behind' },
  { value: 'mini', label: 'Mini/Compact' },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Industrial Cleaning Equipment
            </h1>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Complete range of {products.length} floor scrubbers and sweepers for professional cleaning
            </p>
          </div>
        </div>
      </section>

      {/* Products Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="font-medium text-gray-900">Filter Products:</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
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
                        {product.category === 'scrubber' ? 'Floor Scrubber' : 'Floor Sweeper'}
                      </Badge>
                      <Badge variant="outline" className="text-xs capitalize">
                        {product.type.replace('-', ' ')}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-900 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-xs mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="space-y-1 mb-3">
                      {Object.entries(product.specs).slice(0, 2).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-xs">
                          <span className="text-gray-500">{key}:</span>
                          <span className="font-medium text-gray-900">{value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center text-blue-900 font-medium text-sm pt-3 border-t">
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Card className="inline-block p-8 bg-blue-900 text-white">
              <h3 className="text-2xl font-bold mb-2">Need Help Choosing?</h3>
              <p className="text-blue-200 mb-4">
                Our experts can help you find the right machine for your needs
              </p>
              <Link href="/contact">
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Contact Our Team
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
