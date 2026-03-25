import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import { CartProvider } from "@/context/CartContext";

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[url('/img/bg.jpg')] bg-cover bg-center bg-fixed">
        <Header />
        <div className="mx-4 my-4 rounded-3xl bg-white/20 backdrop-blur-sm overflow-hidden">
          <Navbar variant="default" />
          <main className="px-6 py-8">
            {children}
          </main>
        </div>
        <Footer />
      </div>
    </CartProvider>
  );
}