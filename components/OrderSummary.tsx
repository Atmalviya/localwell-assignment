"use client";

import Image from "next/image";
import Dolo500Tablet from "@/public/dolo.png";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { StaticImageData } from "next/image";

interface OrderItem {
  name: string;
  description: string;
  image?: string | StaticImageData;
}

interface OrderSummaryProps {
  items: OrderItem[];
  additionalItems?: OrderItem[];
}

export default function OrderSummary({
  items,
  additionalItems = [],
}: OrderSummaryProps) {
  const [isItemsExpanded, setIsItemsExpanded] = useState(false);

  return (
    <div>
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">
        Order Summary
      </h3>
      <div className="mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-200">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3 sm:gap-4 mb-2 sm:mb-3">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-50 rounded-lg shrink-0 flex items-center justify-center border border-blue-100">
              <Image
                src={item.image || Dolo500Tablet}
                alt={item.name}
                width={50}
                height={50}
                className="w-full h-full object-contain p-1"
              />
            </div>
            <div className="flex-1 pt-1">
              <p className="text-xs sm:text-sm font-semibold text-gray-900 mb-1">
                {item.name}
              </p>
              <p className="text-xs text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}

        {isItemsExpanded && additionalItems.length > 0 && (
          <div className="space-y-2 sm:space-y-3 mb-2 sm:mb-3 transition-all duration-300">
            {additionalItems.map((item, index) => (
              <div key={index} className="flex gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-50 rounded-lg shrink-0 flex items-center justify-center border border-blue-100">
                  <Image
                    src={item.image || Dolo500Tablet}
                    alt={item.name}
                    width={50}
                    height={50}
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs sm:text-sm font-semibold text-gray-900 mb-1">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {additionalItems.length > 0 && (
          <button
            onClick={() => setIsItemsExpanded(!isItemsExpanded)}
            className="flex items-center gap-1 text-xs sm:text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            {isItemsExpanded ? (
              <>
                <span>Show less</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>+{additionalItems.length} More items</span>
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

