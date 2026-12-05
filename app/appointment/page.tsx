import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Phone,
} from "lucide-react";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Appointments | Dr Anuradha Pradhan",
  description:
    "Find Dr Anuradha Pradhan’s visiting hours and contact details for Kar Vision Eye Hospital and Opticare Eye Hub in Bhubaneswar.",
};

const locations = [
  {
    name: "Kar Vision Eye Hospital",
    area: "Satya Nagar, Bhubaneswar",
    image:
      "https://res.cloudinary.com/pr4dhan/image/upload/v1745128981/KAra_arqohe.png",
    days: "Monday – Thursday",
    hours: "9:00 AM – 2:00 PM",
    address: "10, Janpath, Satya Nagar, Bhubaneswar, Odisha 751007",
    // map: "https://www.google.com/maps/search/?api=1&query=Kar+Vision+Eye+Hospital+10+Janpath+Satya+Nagar+Bhubaneswar",
    // phones: [{ label: "+91 94387 94618", href: "+919438794618" }],
  },
  {
    id: "opticare-booking",
    name: "OPTICARE Eye Hub",
    link: "/opticare",
    area: "Niladri Vihar, Bhubaneswar",
    image:
      "https://res.cloudinary.com/pr4dhan/image/upload/v1795937536/Opticare.jpg",
    days: "Monday – Saturday",
    hours: "6:30 PM – 7:30 PM",
    address:
      "In front of Buddha Jayanti Park, Niladri Vihar, Chandrasekharpur, Bhubaneswar, Odisha 751021",
    map: "https://maps.app.goo.gl/jG5PYUKT5oxr7Qig7",
    phones: [{ label: "+91 79786 41851", href: "+917978641851" }],
  },
];

export default function Appointment() {
  return (
    <main className="text-stone-800 dark:text-stone-200">
      <section
        id="locations"
        className="mx-auto max-w-7xl px-6 pb-12 pt-24 sm:px-10 lg:px-16 lg:pb-14 lg:pt-28"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-800 dark:border-teal-400/20 dark:bg-teal-950/40 dark:text-teal-300">
          <span className="h-2 w-2 rounded-full bg-teal-500" /> Consultations in
          Bhubaneswar
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-16">
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            Plan your visit.
            <br />
            <span className="text-teal-700 dark:text-teal-400">
              Care for your vision.
            </span>
          </h1>
          <div className="lg:pb-1">
            <p className="max-w-lg text-base leading-8 text-stone-600 dark:text-stone-400 sm:text-lg">
              Find Dr Anuradha Pradhan’s visiting hours and contact the location
              that works best for you.
            </p>
          </div>
        </div>
        <p className="mb-4 mt-6 text-sm leading-6 text-stone-500 dark:text-stone-400">
          These are the doctor’s visiting hours. Please call ahead to confirm
          availability.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          {locations.map((location) => (
            <article
              key={location.name}
              id={location.id}
              tabIndex={location.id ? -1 : undefined}
              className="scroll-mt-20 flex h-full flex-col rounded-[1.5rem] border border-stone-200 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-5"
            >
              <div className="flex items-center gap-3 border-b border-stone-100 pb-3 dark:border-stone-800">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-stone-100 bg-white p-2 dark:border-stone-700">
                  <Image
                    src={location.image}
                    alt=""
                    width={80}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400">
                    {location.area}
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                    {location.link ? (<Link href={location.link} >{location.name}</Link>) : (location.name)}
                  </h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 py-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
                    <Clock3 size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                      Doctor’s visiting hours
                    </p>
                    <p className="mt-1 font-semibold">{location.days}</p>
                    <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                      {location.hours}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-teal-50 p-2 text-teal-700 dark:bg-teal-950 dark:text-teal-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
                      Address
                    </p>
                    <p className="mt-1 text-sm leading-6 text-stone-600 dark:text-stone-400">
                      {location.address}
                    </p>
                    {location.map && (
                      <a
                        href={location.map}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
                      >
                      Get directions <ArrowUpRight size={15} />
                    </a>)}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-stone-100 pt-3 dark:border-stone-800">
                {location.phones?.map((phone) => (
                  <a
                    key={phone.href}
                    href={`tel:${phone.href}`}
                    className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2 text-sm font-semibold transition hover:border-teal-600 hover:text-teal-700 dark:border-stone-700 dark:hover:text-teal-400"
                  >
                    <Phone size={15} /> {phone.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-stone-900 p-8 text-white dark:bg-teal-950 sm:p-10 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
              <CalendarDays size={17} /> Before your visit
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              A little planning goes a long way.
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-stone-300">
              Call your preferred location to confirm the doctor’s availability
              and arrange your consultation.
            </p>
          </div>
          <Link
            href="/opticare"
            className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            Explore OPTICARE <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
