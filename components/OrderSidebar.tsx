"use client";

import { useEffect, useRef, useState } from "react";
import DeliveryAddress from "./DeliveryAddress";
import OrderSummary from "./OrderSummary";
import CostBreakdown from "./CostBreakdown";
import AmountPaid from "./AmountPaid";
import { StaticImageData } from "next/image";

interface OrderItem {
  name: string;
  description: string;
  image?: string | StaticImageData;
}

interface CostItem {
  label: string;
  amount: number;
  isDiscount?: boolean;
}

interface PaymentInfo {
  method: string;
  from?: string;
  transactionId?: string;
  date?: string;
}

interface OrderSidebarProps {
  deliveryAddress: {
    addressType: string;
    address: string;
    expectedDeliveryDate: string;
  };
  orderItems: OrderItem[];
  additionalItems?: OrderItem[];
  costs: CostItem[];
  amountPaid: number;
  savings?: number;
  paymentInfo?: PaymentInfo;
}

export default function OrderSidebar({
  deliveryAddress,
  orderItems,
  additionalItems = [],
  costs,
  amountPaid,
  savings,
  paymentInfo,
}: OrderSidebarProps) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <DeliveryAddress
        addressType={deliveryAddress.addressType}
        address={deliveryAddress.address}
        expectedDeliveryDate={deliveryAddress.expectedDeliveryDate}
      />

      <div>
        <OrderSummary items={orderItems} additionalItems={additionalItems} />

        <CostBreakdown costs={costs} />

        <AmountPaid
          amount={amountPaid}
          savings={savings}
        />

        {/* Paid via UPI Section */}
        {paymentInfo && (
          <div className="">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
              Paid via {paymentInfo.method}
            </h3>
            <div className="space-y-1.5 sm:space-y-2">
              {paymentInfo.from && (
                <div className="flex justify-left text-xs sm:text-sm gap-2">
                  <span className="text-gray-900">From :</span>
                  <span className="text-gray-900 font-medium">{paymentInfo.from}</span>
                </div>
              )}
              {paymentInfo.transactionId && (
                <div className="flex justify-left text-xs sm:text-sm gap-2">
                  <span className="text-gray-500">Txn ID:</span>
                  <span className="text-gray-500 font-medium break-all">
                    {paymentInfo.transactionId}
                  </span>
                </div>
              )}
              {paymentInfo.date && (
                <div className="flex justify-left text-xs sm:text-sm gap-2">
                  <span className="text-gray-500">Date:</span>
                  <span className="text-gray-500 font-medium">{paymentInfo.date}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function OrderSidebarButtons() {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  const sidebarContainerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const checkMobile = () => window.innerWidth < 1024;

    const handleScroll = (scrollY: number, container?: HTMLElement) => {
      if (ticking.current) return;

      ticking.current = true;
      requestAnimationFrame(() => {
        const scrollDelta = scrollY - lastScrollY.current;
        const threshold = 5;
        const isMobile = checkMobile();


        let isAtBottom = false;
        if (!isMobile && container) {
          const { scrollTop, scrollHeight, clientHeight } = container;
          isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
        }

        if (isMobile) {
          if (scrollDelta < -threshold || scrollY <= 10) {
            setIsVisible(true);
          } 
          else if (scrollDelta > threshold && scrollY > 50) {
            setIsVisible(false);
          }
        } else {
          if (scrollDelta < -threshold || scrollY <= 10 || isAtBottom) {
            setIsVisible(true);
          } 
          else if (scrollDelta > threshold && scrollY > 50 && !isAtBottom) {
            setIsVisible(false);
          }
        }

        lastScrollY.current = scrollY;
        ticking.current = false;
      });
    };

    const handleWindowScroll = () => {
      if (checkMobile()) {
        handleScroll(window.scrollY);
      }
    };

    const handleSidebarScroll = (e: Event) => {
      if (!checkMobile() && sidebarContainerRef.current) {
        const container = e.target as HTMLElement;
        handleScroll(container.scrollTop, container);
      }
    };

    const initializeListeners = () => {
      const isMobile = checkMobile();
      
      if (isMobile) {
        lastScrollY.current = window.scrollY;
        window.addEventListener('scroll', handleWindowScroll, { passive: true });
      } else {
        sidebarContainerRef.current = document.getElementById('sidebar-scroll-container');
        if (sidebarContainerRef.current) {
          const container = sidebarContainerRef.current;
          lastScrollY.current = container.scrollTop;
          
          const { scrollTop, scrollHeight, clientHeight } = container;
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
          if (isAtBottom) {
            setIsVisible(true);
          }
          
          container.addEventListener('scroll', handleSidebarScroll, { passive: true });
        }
      }
    };

    const handleResize = () => {
      setIsVisible(true);
      window.removeEventListener('scroll', handleWindowScroll);
      if (sidebarContainerRef.current) {
        sidebarContainerRef.current.removeEventListener('scroll', handleSidebarScroll);
      }
      initializeListeners();
    };

    initializeListeners();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleWindowScroll);
      window.removeEventListener('resize', handleResize);
      if (sidebarContainerRef.current) {
        sidebarContainerRef.current.removeEventListener('scroll', handleSidebarScroll);
      }
    };
  }, []);

  return (
    <div 
      className={`fixed lg:sticky bottom-0 left-0 right-0 z-50 flex gap-2 sm:gap-3 p-4 sm:p-6 bg-white border-t border-gray-200 shadow-[0_-8px_16px_-4px_rgba(0,0,0,0.07)] transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <button className="flex-1 px-4 sm:px-5 py-2.5 sm:py-3 border-2 border-[#60096A] text-[#60096A] rounded-lg font-semibold hover:bg-purple-50 transition-colors text-xs sm:text-sm">
        Explore more
      </button>
      <button
        className="flex-1 px-4 sm:px-5 py-2.5 sm:py-3 text-white rounded-lg font-semibold transition-colors text-xs sm:text-sm"
        style={{
          background: "linear-gradient(90deg, #6E0B78 0%, #B311C5 100%)"
        }}
      >
        Track Order
      </button>
    </div>
  );
}

