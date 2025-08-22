import { TrendingUp } from 'lucide-react';

const Footer = () => (
  <footer className="bg-gray-800 text-white py-12">
    <div className="container mx-auto px-4 text-center">
      <div className="flex justify-center items-center space-x-2 mb-4">
        <TrendingUp className="h-8 w-8 text-blue-400" />
        <span className="text-2xl font-bold">InvestMentor</span>
      </div>
      <p className="text-gray-400 mb-4">Platform pembelajaran investasi saham terpercaya</p>
      <p className="text-gray-500 text-sm">&copy; 2025 InvestMentor. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;