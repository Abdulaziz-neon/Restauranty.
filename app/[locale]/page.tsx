"use client";
import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import Image from "next/image";
import barg1 from "../../public/img/barg1.svg";
import CarouselSection from "@/components/home/CarouselSection";
import TableSection from "@/components/home/TableSection";
import WhySection from "@/components/home/WhySection";
import GalerySection from "@/components/home/GalerySection";
import Footer from "@/components/layout/Footer";


export default function LandingPage() {
  return (
    <main className="relative">
      <Image
        src={barg1}
        alt="Background"
        className="absolute -left-9 top-30 z-30 pointer-events-none"
        width={290}
        height={290}
      />
      <Header />
      <div className="relative">
        <Navbar variant="floating" />
        <HeroSection />
      </div>

      <CarouselSection />
      <TableSection />
      <WhySection />
      <GalerySection />
      <Footer/>
    </main>
  );
}