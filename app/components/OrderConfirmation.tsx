"use client";

import { BadgeCheck } from "lucide-react";
import { Confetti } from "@/components/ui/confetti";
import Image from "next/image";
import PrescriptionImage from "@/public/prescription.png";
export default function OrderConfirmation() {
  return (
    <div className="w-full max-w-4xl mx-auto text-center text-white px-6 lg:px-12">
      {/* Success Icon with Confetti */}
      <div className="relative mb-10 flex justify-center -mt-50">
        <div className="relative w-full h-40 flex items-center justify-center">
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
          
          {/* Checkmark Circle - Larger size */}
          <BadgeCheck className="w-17 h-17 text-white relative z-10 animate-pulse" />
        </div>
      </div>

      {/* Great Job Text */}
      <h2 className="text-xl font-medium mb-5 text-white">Great Job</h2>

      {/* Order Number - Larger and bolder */}
      <h1 className="text-xl lg:text-2xl font-bold mb-6 text-white leading-tight px-2">
        Your Order No. 122334455 is Placed
      </h1>

      {/* Notification Message */}
      <p className="text-[18px] mb-10 text-white/90 min-w-[580px] mx-auto px-2">
      We will notify you once this order gets confirmed and send your updates thereafter
      </p>

      {/* Doctor Consultation Card - Positioned within green section */}
      <div 
        className="bg-white rounded-lg shadow-lg mx-auto mt-8 flex flex-col items-center justify-center gap-6 px-6 py-4"
        style={{
          width: '802px',
          maxWidth: '100%',
          minHeight: '184px',
          borderRadius: '8px',
          opacity: 1
        }}
      >
        {/* Prescription Image */}
        <div 
          className="shrink-0"
          style={{
            width: '90px',
            height: '115px',
            opacity: 1
          }}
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
        <p className="text-gray-800 text-sm text-center font-medium leading-relaxed flex-1">
          We&apos;re now scheduling a free doctor consultation to confirm this
          order
        </p>
      </div>
    </div>
  );
}

