interface CostItem {
  label: string;
  amount: number;
  isDiscount?: boolean;
}

interface CostBreakdownProps {
  costs: CostItem[];
}

export default function CostBreakdown({ costs }: CostBreakdownProps) {
  return (
    <div className="space-y-2.5 sm:space-y-3.5 mb-6 sm:mb-8">
      {costs.map((cost, index) => (
        <div
          key={index}
          className={`flex justify-between text-xs sm:text-sm ${
            index === costs.length - 1 ? "pb-3 sm:pb-4 border-b border-gray-200" : ""
          }`}
        >
          <span className={cost.isDiscount ? "text-[#106536]" : "text-gray-600"}>
            {cost.label}
          </span>
          <span
            className={`font-semibold ${
              cost.isDiscount ? "text-[#106536]" : "text-gray-900"
            }`}
          >
            {cost.isDiscount ? "-" : ""}₹{cost.amount.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      ))}
    </div>
  );
}

