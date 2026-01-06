"use client";

import { BadgeCheck } from "lucide-react";
import { Confetti } from "@/components/ui/confetti";
import Image from "next/image";
import PrescriptionImage from "@/public/prescription.png";
export default function OrderConfirmation() {
  return (
    <div className="w-full max-w-4xl mx-auto text-center text-white px-4 sm:px-6 lg:px-12">
      {/* Success Icon with Confetti */}
      <div className="relative mb-6 sm:mb-8 lg:mb-10 flex justify-center">
        <div className="relative w-full h-32 sm:h-36 lg:h-40 flex items-center justify-center">
          <Confetti
            className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
            options={{
              particleCount: 150,
              spread: 40,
              origin: { x: 0.5, y: 0.5 },
              colors: ['#FFD700', '#FF69B4', '#00CED1', '#9370DB', '#FF6347', '#FFA500', '#FF1493', '#00FF00'],
              startVelocity: 35,
              gravity: 0.6,
              decay: 0.92,
              ticks: 200,
            }}
          />
          
          {/* Checkmark Circle - Responsive size */}
          <BadgeCheck className="w-30 h-30  text-white relative z-10 animate-pulse" />
        </div>
      </div>

      {/* Great Job Text */}
      <h2 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4 lg:mb-5 text-white">Great Job</h2>

      {/* Order Number - Responsive */}
      <h1 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-5 lg:mb-6 text-white leading-tight px-2">
        Your Order No. 122334455 is Placed
      </h1>

      {/* Notification Message */}
      <p className="text-sm sm:text-base lg:text-[18px] mb-6 sm:mb-8 lg:mb-10 text-white/90 mx-auto px-2">
        We will notify you once this order gets confirmed and send your updates thereafter
      </p>

      {/* Doctor Consultation Card - Responsive */}
      <div 
        className="bg-white rounded-lg shadow-lg mx-auto mt-6 sm:mt-8 flex flex-col items-center justify-center gap-4 sm:gap-6 px-4 sm:px-6 py-4 sm:py-6 w-full h-52 max-w-full sm:max-w-md lg:max-w-[802px]"
        style={{
          minHeight: 'auto',
          borderRadius: '8px',
        }}
      >
        {/* Prescription Image */}
        <div 
          className="shrink-0 w-24 h-30"
        >
          <Image 
            src={PrescriptionImage} 
            alt="Prescription" 
            width={90} 
            height={115}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Consultation Message */}
        <p className="text-gray-800 text-xs sm:text-sm text-center font-medium leading-relaxed">
          We&apos;re reviewing your prescription now to confirm your order
        </p>
      </div>
    </div>
  );
}

