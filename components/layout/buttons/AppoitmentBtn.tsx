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
      // className="px-3 py-2 text-xs sm:px-3 sm:py-1 sm:text-base rounded-full lg:rounded-md bg-teal-500 text-stone-100 font-bold transition-colors duration-300 ease-in-out hover:bg-stone-100 hover:text-black border border-teal-500 hover:border-stone-500"
      className="px-3 py-2 sm:py-1 text-xs sm:text-base rounded-full lg:rounded-md font-semibold shadow-sm transition-colors duration-200 border bg-stone-900 text-stone-50 border-stone-500 hover:bg-stone-700 active:bg-stone-950 dark:bg-teal-500 dark:text-stone-950 dark:border-teal-400 dark:hover:bg-teal-400 dark:active:bg-teal-600"
    >
      Book Appointment
    </Link>
  );
}
