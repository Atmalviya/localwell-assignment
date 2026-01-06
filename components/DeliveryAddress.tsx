interface DeliveryAddressProps {
  addressType: string;
  address: string;
  expectedDeliveryDate: string;
}

export default function DeliveryAddress({
  addressType,
  address,
  expectedDeliveryDate,
}: DeliveryAddressProps) {
  return (
    <div className="mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-200">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-5">
        Delivering to
      </h3>
      <div className="space-y-2 sm:space-y-3">
        <p className="text-sm font-semibold text-gray-800">{addressType}</p>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          {address}
        </p>
        <p className="text-xs sm:text-sm font-semibold text-orange-500 mt-3 sm:mt-4">
          Expected delivery date : {expectedDeliveryDate}
        </p>
      </div>
    </div>
  );
}

