import Header from "@/components/Header";
import OrderConfirmation from "@/components/OrderConfirmation";
import OrderSidebar, { OrderSidebarButtons } from "@/components/OrderSidebar";
import { headerData, orderSidebarData } from "@/mock";

export default function Home() {

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-white flex flex-col">
      <Header
        {...headerData}
      />
      <div className="flex flex-col lg:flex-row flex-1 lg:overflow-hidden lg:min-h-0">
        <div
          className="w-full lg:w-7/10 flex items-center justify-center px-4 sm:px-6 lg:px-12 xl:px-16 py-8 sm:py-12 lg:py-16 relative h-[calc(100vh-64px)] lg:h-full lg:overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #037253 0%, #05CD7C 100%)",
          }}
        >
          <OrderConfirmation />
        </div>

        <div className="w-full lg:w-3/10 bg-white border-t lg:border-t-0 lg:border-l border-gray-200 flex flex-col relative lg:overflow-hidden">
          <div className="lg:hidden">
            <OrderSidebarButtons />
          </div>
          <div
            id="sidebar-scroll-container"
            className="p-4 sm:p-6 lg:p-8 xl:p-10 lg:overflow-y-auto lg:flex-1 lg:min-h-0 pb-20 lg:pb-0"
          >
            <OrderSidebar {...orderSidebarData} />
          </div>
          <div className="hidden lg:block">
            <OrderSidebarButtons />
          </div>
        </div>
      </div>
    </div>
  );
}
