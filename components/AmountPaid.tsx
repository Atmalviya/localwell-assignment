import Image from "next/image";
import discountBanner from "@/public/discount-banner.png";
import { PartyPopper } from "lucide-react";

interface AmountPaidProps {
  amount: number;
  savings?: number;
}

export default function AmountPaid({
  amount,
  savings
}: AmountPaidProps) {
  return (
    <div className="mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-200">
      <div className="flex justify-between items-baseline mb-2 sm:mb-3">
        <span className="text-xs sm:text-sm font-semibold text-gray-900">
          Amount paid
        </span>
        <span className="text-lg sm:text-xl font-bold text-gray-900">
          ₹{amount.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}*
        </span>
      </div>

      {savings && savings > 0 && (
        <div className="relative rounded-lg p-3 sm:p-4 flex items-center gap-2 mb-2 sm:mb-3 overflow-hidden min-h-[60px] sm:min-h-[70px]">
          <Image
            src={discountBanner}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            fill
            style={{ objectPosition: "center" }}
          />
          <div className="relative z-10 w-full flex justify-center">
            <div className="flex gap-1.5 sm:gap-2 items-center justify-center">
              <PartyPopper className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              <span className="text-xs sm:text-sm font-semibold text-white text-center">
                You saved ₹{savings.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })} on this order!
              </span>
            </div>
          </div>
        </div>
      )}

        <p className="text-xs text-gray-500 leading-relaxed">
            *Prices shown on the page are indicative, inclusive of all taxes and may slightly vary once the final bill.....
            <button className="text-[#60096A] hover:text-[#60096A] underline">
            See more
            </button>
        </p>
    </div>
  );
}

