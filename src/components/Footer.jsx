
import { FaSquareFacebook, FaXTwitter } from 'react-icons/fa6';
import { PiInstagramLogoFill } from 'react-icons/pi';

const Footer = () => {
  return (
    <footer className="bg-[#1a4731] text-white pt-16 pb-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-5xl font-bold mb-4 tracking-tight">KeenKeeper</h2>
        <p className="text-emerald-100/80 mb-10 max-w-xl mx-auto">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>


        <div className="mb-12">
          <p className="text-lg font-semibold mb-6">Social Links</p>
          <div className="flex justify-center gap-4">
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 hover:bg-emerald-100 transition">
              <PiInstagramLogoFill size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 hover:bg-emerald-100 transition">
              <FaSquareFacebook size={20} />
            </a>
            <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-900 hover:bg-emerald-100 transition">
              <FaXTwitter size={20} />
            </a>
          </div>
        </div>


        <div className="border-t border-emerald-800/50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-emerald-100/60">
          <p>© 2026 KeenKeeper. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
