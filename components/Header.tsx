import Image from "next/image";
import MedCartLogo from "@/public/Medcart-logo.svg";
import LocationSelector from "@/components/LocationSelector";
import SearchBar from "@/components/SearchBar";
import NavigationIcons from "@/components/NavigationIcons";

interface HeaderProps {
  location: {
    city: string;
    pincode: string;
  };
}

export default function Header({ location }: HeaderProps) {
  return (
    <header className="hidden lg:block bg-white border-b border-gray-200 px-4 md:px-8 py-3 h-16">
      <div className="flex items-center justify-between max-w-full mx-auto gap-4">
        {/* Left Section - Logo and Location */}
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <Image src={MedCartLogo} alt="MedCart Logo" width={121} height={21} />
          
          <div className="border-b border-r h-8 border-gray-400" />

          <LocationSelector city={location.city} pincode={location.pincode} />
        </div>

        {/* Center Section - Search Bar */}
        <SearchBar placeholder='Search for Medicines or Health Products' />

        {/* Right Section - Navigation Icons */}
        <NavigationIcons />
      </div>
    </header>
  );
}

