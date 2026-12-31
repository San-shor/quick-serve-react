import { Toaster } from "react-hot-toast";
import { Outlet, ScrollRestoration } from "react-router";
import CustomerFooter from "../Customer/CustomerFooter";
import CustomerNavbar from "../Customer/CustomerNavbar";

function CustomerLayout() {
  return (
    <div className="client-ui flex min-h-screen flex-col bg-slate-50">
      <CustomerNavbar />
      <main className="flex-1">
        <Toaster position="top-right" />
        <Outlet />
      </main>
      <CustomerFooter />
      <ScrollRestoration />
    </div>
  );
}

export default CustomerLayout;
