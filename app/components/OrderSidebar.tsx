import Image from "next/image";
import Dolo500Tablet from "@/public/dolo.png";
import Vector515 from "@/public/vector-515.png";
import { PartyPopper } from "lucide-react";

export default function OrderSidebar() {
  return (
    <div className="space-y-8">
      {/* Delivering To Section */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-5">
          Delivering to
        </h3>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-gray-800">Home</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Singhal General store, Varun Path, Varun Nagar, JAIPUR, RAJASTHAN,
            302020, India
          </p>
          <p className="text-sm font-semibold text-orange-500 mt-4">
            Expected delivery date : 25 Dec &apos;25 - 27 Dec &apos;25
          </p>
        </div>
      </div>

      {/* Order Summary Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-5">
          Order Summary
        </h3>

        {/* Items */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <div className="flex gap-4 mb-3">
            {/* Product Image - Tablet Strip */}
            <div className="w-16 h-16 bg-blue-50 rounded-lg shrink-0 flex items-center justify-center border border-blue-100">
              <Image src={Dolo500Tablet} alt="Dolo 500 Tablet" width={50} height={50} />
            </div>
            <div className="flex-1 pt-1">
              <p className="text-sm font-semibold text-gray-900 mb-1">
                Dolo 500 Tablet
              </p>
              <p className="text-xs text-gray-600">Pain killer</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 ">+4 More items</p>
        </div>
        {/* Cost Breakdown */}
        <div className="space-y-3.5 mb-8">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Item total (MRP)</span>
            <span className="text-gray-900 font-semibold">₹4274.43</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Handling charges</span>
            <span className="text-gray-900 font-semibold">₹45</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#106536]">Total Discount</span>
            <span className="text-[#106536] font-semibold">-₹50</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#106536]">Coupon Code</span>
            <span className="text-[#106536] font-semibold">-₹70</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#106536]">Medcart Credits</span>
            <span className="text-[#106536] font-semibold">-₹70</span>
          </div>
          <div className="flex justify-between text-sm pb-4 border-b border-gray-200">
            <span className="text-gray-600">Shipping fee</span>
            <span className="text-gray-900 font-semibold">₹12</span>
          </div>
        </div>

        {/* Amount Paid */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <div className="flex justify-between items-baseline mb-3">
            <span className="text-sm font-semibold text-gray-900">Amount paid</span>
            <span className="text-xl font-bold text-gray-900">₹1,999.00*</span>
          </div>

          {/* Savings Banner */}
          <div className="relative rounded-lg p-4 flex items-center gap-2 mb-3 overflow-hidden">
            {/* Background Image */}
            <Image
              src={Vector515}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              fill
              style={{ objectPosition: 'center' }}
            />
            {/* Content */}
            <div className="relative z-10 w-full flex justify-center">
              <div className="flex gap-2 items-center justify-center">
                <PartyPopper className="w-5 h-5 text-white mb-1" />
                <span className="text-sm font-semibold text-white text-center">
                  You saved ₹577.00 on this order!
                </span>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-gray-500 leading-relaxed">
            *Prices shown on the page are indicative, inclusive of all taxes and may slightly vary once the final bill.....{" "}
            <button className="text-[#60096A] hover:text-[#60096A] underline">See more</button>
          </p>
        </div>

        {/* Paid via UPI Section */}
        <div className="">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Paid via UPI
          </h3>
          <div className="space-y-2">
            <div className="flex justify-left text-sm gap-2">
              <span className="text-gray-900">From :</span>
              <span className="text-gray-900 font-medium">Slice cc (XX9395)</span>
            </div>
            <div className="flex justify-left text-sm gap-2">
              <span className="text-gray-500">Txn ID:</span>
              <span className="text-gray-500 font-medium">123456789012345</span>
            </div>
            <div className="flex justify-left text-sm gap-2">
              <span className="text-gray-500">Date:</span>
              <span className="text-gray-500 font-medium">29 Dec &apos;25 8:10 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderSidebarButtons() {
  return (
    <div className="flex gap-3 p-6 bg-white border-t border-gray-200 shadow-[0_-8px_16px_-4px_rgba(0,0,0,0.07)]">
      <button className="flex-1 px-5 py-3 border-2 border-[#60096A] text-[#60096A] rounded-lg font-semibold hover:bg-purple-50 transition-colors text-sm">
        Explore more
      </button>
      <button
        className="flex-1 px-5 py-3 text-white rounded-lg font-semibold transition-colors text-sm"
        style={{
          background: "linear-gradient(90deg, #6E0B78 0%, #B311C5 100%)"
        }}
      >
        Track Order
      </button>
    </div>
  );
}

