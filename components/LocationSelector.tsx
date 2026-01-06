import { ChevronDown } from "lucide-react";

interface LocationSelectorProps {
  city: string;
  pincode: string;
}

export default function LocationSelector({
  city,
  pincode,
}: LocationSelectorProps) {
  return (
    <div className="flex flex-col items-start text-gray-700 cursor-pointer hover:text-gray-900">
      <span className="text-sm font-semibold text-[#666666]">Delivery to</span>
      <div className="flex items-center gap-1">
        <span className="text-sm font-semibold font-poppins">
          {city}, {pincode}
        </span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
  );
}

