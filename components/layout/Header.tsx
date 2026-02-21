import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-gray-800">
          Virgin Destination
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
          <Link href="/about" className="text-gray-600 hover:text-gray-900">About</Link>
          <Link href="/accommodations" className="text-gray-600 hover:text-gray-900">Stay</Link>
          <Link href="/activities" className="text-gray-600 hover:text-gray-900">Experiences</Link>
          <Link href="/gallery" className="text-gray-600 hover:text-gray-900">Gallery</Link>
          <Link href="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link 
            href="/booking" 
            className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
