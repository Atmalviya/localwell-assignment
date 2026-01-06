import { UserRound, ShoppingCart, Plus, EllipsisVertical } from "lucide-react";

export default function NavigationIcons() {
  return (
    <div className="flex items-center gap-8 shrink-0">

    <button className="flex items-center gap-2 text-black hover:text-[#60096A] px-3">
      <UserRound className="w-5 h-5 text-[#60096A]"/>
      <span className="text-md font-medium hidden md:inline">Login</span>
    </button>

    <button className="flex items-center gap-2 text-black hover:text-[#60096A] px-3">
      <ShoppingCart className="w-5 h-5 text-[#60096A]" />
      <span className="text-md font-medium hidden md:inline">Cart</span>
    </button>

    <button className="flex items-center gap-2 text-black hover:text-[#60096A] px-3">
      <Plus className="w-5 h-5 text-[#60096A]  " />
      <span className="text-md font-medium hidden md:inline">Become a seller</span>
    </button>

    <button className="text-black hover:text-[#60096A]">
      <EllipsisVertical className="w-5 h-5 text-[#60096A]" />
    </button>
  </div>
);
}

