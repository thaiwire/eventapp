import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';

export default function Header() {
  return (
    <header className='border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50'>
      <div className='container mx-auto px-4 py-4 flex items-center justify-between'>
        <Link href='/' className='flex items-center gap-2 text-xl font-bold'>
          <div className='bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-lg'>
            <Calendar className='w-5 h-5 text-white' />
          </div>
          <span className='bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600'>
            EventBooking
          </span>
        </Link>
        
        <nav className='flex items-center gap-4'>
          <Link href='/'>
            <Button variant='ghost'>Home</Button>
          </Link>
          <Link href='/user/events'>
            <Button variant='ghost'>Events</Button>
          </Link>
          <Link href='/login'>
            <Button variant='ghost'>Sign In</Button>
          </Link>
          <Link href='/register'>
            <Button>Get Started</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
