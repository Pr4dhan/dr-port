"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AppointmentBtn() {
  const pathname = usePathname();

  return (
    <Link
      href="/appointment#opticare-booking"
      onClick={() => {
        if (pathname === "/appointment") {
          const card = document.getElementById("opticare-booking");
          card?.focus({ preventScroll: true });
          card?.scrollIntoView({ block: "start" });
        }
      }}
      className="px-3 py-2 text-xs sm:px-3 sm:py-1 sm:text-base rounded-full lg:rounded-md bg-teal-500 text-stone-100 font-bold transition duration-200 hover:bg-stone-100 hover:text-black border border-transparent hover:border-stone-500"
    >
      Book Appointment
    </Link>
  );
}
