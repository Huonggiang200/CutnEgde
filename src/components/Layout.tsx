import { Outlet, ScrollRestoration } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileConversionBar } from "./MobileConversionBar";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-limestone selection:bg-moss/30 selection:text-forest">
      <Header />
      <main className="flex-1 w-full pt-20">
        <Outlet />
      </main>
      <Footer />
      <MobileConversionBar />
      <ScrollRestoration />
    </div>
  );
}
