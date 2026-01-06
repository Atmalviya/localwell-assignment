import { Search } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
}

export default function SearchBar({
  placeholder = "Search for Medicines or Health Products",
}: SearchBarProps) {
  return (
    <div className="flex-1 mx-6 hidden lg:block">
      <div className="relative">
        <div className="relative group">
          <input
            type="text"
            placeholder={placeholder}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#60096A] focus:border-transparent text-sm bg-gray-50 text-gray-900 peer"
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-900 peer-focus:text-[#60096A] transition-colors" />
        </div>
      </div>
    </div>
  );
}

