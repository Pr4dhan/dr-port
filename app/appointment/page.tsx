"use client";

// import Image from "next/image";
import React from "react";
import Footer from "@/components/layout/Footer";
import HospitalCard from "@/components/HospitalCard";

export default function Appointment() {
  return (
    <>
      <div className={"min-h-screen flex flex-col"}>
        <div className="flex flex-col justify-center items-center w-full text-center mb-12 xl:justify-items-center pt-25 text-3xl text-black dark:text-white font-bold">
          <div className="text-2xl md:text-4xl text-stone-800 dark:text-stone-200 font-semibold mb-4">
            Hospital Visit Schedule
          </div>

          <p className="text-base md:text-xl text-stone-700 dark:text-stone-300 mx-auto max-w-4xl">
            Find the days and times when Dr. Anuradha Pradhan is available at
            listed hospitals
          </p>
        </div>
        <div className="w-full flex justify-center">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 justify-items-center max-w-5xl w-full">
            <HospitalCard
              name="Kar Vision Eye Hospital"
              imageUrl="https://res.cloudinary.com/pr4dhan/image/upload/v1745128981/KAra_arqohe.png"
              schedule="Mon to Sat: 9 AM to 5 PM"
              location="10, Janpath, Satya Nagar, Bhubaneswar, Odisha, 751007"
              mapUrl="https://maps.app.goo.gl/jG5PYUKT5oxr7Qig7"
              phone=" (+91) 81143 88593"
              phone2=" (+91) 94387 94618"
              // isOpen={true}
            />

            <HospitalCard
              name="Opticare Eye Hub"
              imageUrl="https://res.cloudinary.com/pr4dhan/image/upload/c_auto,h_240,w_240/e_upscale/f_auto/q_auto/Screenshot_2026-11-29_at_12.59.45_PM_d4oxgk.png"
              schedule="Mon to Sat: 6.30 PM to 7.30 PM"
              location="Infront of Buddha Jayanti Park, Niladri Vihar, Chandrasekharpur, Bhubaneswar, Odisha 751021"
              mapUrl="https://maps.app.goo.gl/jG5PYUKT5oxr7Qig7"
              phone=" (+91) 79786 41851"
              phone2=" (+91) 79786 41851"
              // isOpen={false}
            />
          </div>
        </div>
        <footer className="mt-auto">
          <Footer />
        </footer>
      </div>
    </>
  );
}
