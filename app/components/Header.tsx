import Image from "next/image";
import MedCartLogo from "@/public/Medcart-logo.svg";
import { ChevronDown, Search, UserRound, ShoppingCart, Plus, EllipsisVertical } from "lucide-react";
export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-8 py-3 h-16">
      <div className="flex items-center justify-between max-w-full mx-auto gap-4">
        {/* Left Section - Logo and Location */}
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <Image src={MedCartLogo} alt="MedCart Logo" width={121} height={21} />
          
          <div className="border-b border-r h-8 border-gray-400" />

          <div className="flex flex-col items-start  text-gray-700 cursor-pointer hover:text-gray-900">
            <span className="text-sm font-semibold text-[#666666]">Delivery to</span>
            <div className="flex items-center gap-1">
            <span className="text-sm font-semibold font-poppins">Bengaluru, 560102</span>
            <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Center Section - Search Bar */}
        <div className="flex-1 mx-6 hidden lg:block">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for Medicines or Health Products"
              className="w-full px-4 py-2.5  border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60096A] focus:border-transparent text-sm bg-gray-50 text-gray-900"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-900" />
            
          </div>
        </div>

        {/* Right Section - Navigation Icons */}
        <div className="flex items-center gap-8 shrink-0">
          {/* Login */}
          <button className="flex items-center gap-2 text-black hover:text-[#60096A] px-3">
            <UserRound className="w-5 h-5 text-[#60096A]"/>
            <span className="text-md font-medium hidden md:inline">Login</span>
          </button>
          {/* Cart */}
          <button className="flex items-center gap-2 text-black hover:text-[#60096A] px-3">
            <ShoppingCart className="w-5 h-5 text-[#60096A]" />
            <span className="text-md font-medium hidden md:inline">Cart</span>
          </button>

          {/* Become a seller */}
          <button className="flex items-center gap-2 text-black hover:text-[#60096A] px-3">
            <Plus className="w-5 h-5 text-[#60096A]  " />
            <span className="text-md font-medium hidden md:inline">Become a seller</span>
          </button>

          {/* Menu */}
          <button className="text-black hover:text-[#60096A]">
            <EllipsisVertical className="w-5 h-5 text-[#60096A]" />
          </button>
        </div>
      </div>
    </header>
  );
}

