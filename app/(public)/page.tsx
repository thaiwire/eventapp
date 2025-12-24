import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';
import { Calendar, MapPin, Users, Sparkles, Ticket, Clock } from 'lucide-react';
import Header from '@/components/Header';

function Homepage() {
  return (
    <div className='min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50'>
      <Header />
      {/* Hero Section */}
      <section className='container mx-auto px-4 py-20 md:py-32'>
        <div className='max-w-4xl mx-auto text-center'>
          <div className='inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6'>
            <Sparkles className='w-4 h-4' />
            <span>Your Gateway to Amazing Events</span>
          </div>
          
          <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600'>
            Discover & Book Events Near You
          </h1>
          
          <p className='text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto'>
            From concerts and festivals to workshops and meetups. Find the perfect event and book your spot in seconds.
          </p>
          
          <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
            <Link href='/register'>
              <Button size='lg' className='text-base px-8 py-6 h-auto'>
                Get Started Free
              </Button>
            </Link>
            <Link href='/login'>
              <Button variant='outline' size='lg' className='text-base px-8 py-6 h-auto'>
                Sign In
              </Button>
            </Link>
          </div>
          
          <div className='mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-500'>
            <div className='flex items-center gap-2'>
              <Ticket className='w-5 h-5 text-purple-600' />
              <span>1000+ Events</span>
            </div>
            <div className='flex items-center gap-2'>
              <Users className='w-5 h-5 text-purple-600' />
              <span>50K+ Users</span>
            </div>
            <div className='flex items-center gap-2'>
              <MapPin className='w-5 h-5 text-purple-600' />
              <span>100+ Cities</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='container mx-auto px-4 py-20'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>Why Choose Us</h2>
          <p className='text-gray-600 max-w-2xl mx-auto'>
            Everything you need to discover and attend amazing events
          </p>
        </div>

        <div className='grid md:grid-cols-3 gap-8 max-w-5xl mx-auto'>
          <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100'>
            <div className='bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6'>
              <Calendar className='w-7 h-7 text-purple-600' />
            </div>
            <h3 className='text-xl font-bold mb-3'>Easy Booking</h3>
            <p className='text-gray-600'>
              Browse and book tickets for your favorite events in just a few clicks. Simple, fast, and secure.
            </p>
          </div>

          <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100'>
            <div className='bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6'>
              <MapPin className='w-7 h-7 text-blue-600' />
            </div>
            <h3 className='text-xl font-bold mb-3'>Local & Global</h3>
            <p className='text-gray-600'>
              Discover events happening near you or explore exciting opportunities around the world.
            </p>
          </div>

          <div className='bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100'>
            <div className='bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6'>
              <Clock className='w-7 h-7 text-green-600' />
            </div>
            <h3 className='text-xl font-bold mb-3'>Real-Time Updates</h3>
            <p className='text-gray-600'>
              Get instant notifications about your events, changes, and exclusive early-bird offers.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='container mx-auto px-4 py-20'>
        <div className='bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 md:p-16 text-center text-white max-w-4xl mx-auto'>
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>
            Ready to Get Started?
          </h2>
          <p className='text-lg mb-8 text-purple-100 max-w-2xl mx-auto'>
            Join thousands of event enthusiasts and never miss out on amazing experiences.
          </p>
          <Link href='/register'>
            <Button size='lg' variant='secondary' className='text-base px-8 py-6 h-auto'>
              Create Your Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className='container mx-auto px-4 py-12 text-center text-gray-600 border-t'>
        <p>&copy; 2025 EventBooking. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Homepage