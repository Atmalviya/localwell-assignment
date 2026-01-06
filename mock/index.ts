import Dolo500Tablet from "@/public/dolo.png";


export const headerData = {
  location: {
    city: "Bengaluru",
    pincode: "560102",
  },
};

export const orderSidebarData = {
  deliveryAddress: {
    addressType: "Home",
    address:
      "Singhal General store, Varun Path, Varun Nagar, JAIPUR, RAJASTHAN, 302020, India",
    expectedDeliveryDate: "25 Dec '25 - 27 Dec '25",
  },
  orderItems: [
    {
      name: "Dolo 500 Tablet",
      description: "Pain killer",
      image: Dolo500Tablet,
    },
  ],
  additionalItems: [
    { name: "Paracetamol 500mg", description: "Fever reducer" },
    { name: "Cough Syrup", description: "Cough relief" },
    { name: "Vitamin D3", description: "Supplements" },
    { name: "Bandages Pack", description: "First aid" },
  ],
  costs: [
    { label: "Item total (MRP)", amount: 4274.43 },
    { label: "Handling charges", amount: 45 },
    { label: "Total Discount", amount: 50, isDiscount: true },
    { label: "Coupon Code", amount: 70, isDiscount: true },
    { label: "Medcart Credits", amount: 70, isDiscount: true },
    { label: "Shipping fee", amount: 12 },
  ],
  amountPaid: 1999.0,
  savings: 577.0,
  paymentInfo: {
    method: "UPI",
    from: "Slice cc (XX9395)",
    transactionId: "123456789012345",
    date: "29 Dec '25 8:10 PM",
  },
};
