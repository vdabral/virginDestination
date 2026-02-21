import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Virgin Destination</h3>
          <p className="text-sm">Experience the raw beauty of nature with our eco-friendly stays and thrilling adventures.</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/accommodations" className="hover:text-white transition">Accommodations</Link></li>
            <li><Link href="/activities" className="hover:text-white transition">Activities</Link></li>
            <li><Link href="/gallery" className="hover:text-white transition">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>Email: info@virgindestination.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Himalayan Foothills</li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Admin</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/admin/login" className="hover:text-white transition">Admin Login</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-sm text-center">
        &copy; {new Date().getFullYear()} Virgin Destination. All rights reserved.
      </div>
    </footer>
  );
}
