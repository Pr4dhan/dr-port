import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Eye,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";
import Footer from "@/components/layout/Footer";
import ClinicGallery from "./ClinicGallery";

export const metadata: Metadata = {
  title: "Opticare Eye Hub | Eye Care in Bhubaneswar",
  description:
    "Visit Opticare Eye Hub in Niladri Vihar, Bhubaneswar. Contact us for eye care and consultation information.",
  openGraph: {
    title: "Opticare Eye Hub | See Better. Live Brighter.",
    description:
      "Visit Opticare Eye Hub in Niladri Vihar, Bhubaneswar. Contact us for eye care and consultation information.",
    url: "https://www.anuradhapradhan.com/opticare",
    siteName: "Opticare Eye Hub",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/pr4dhan/image/upload/v1795945155/opcare_vrfzv7.jpg",
        type: "image/jpeg",
        alt: "Opticare Eye Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Opticare Eye Hub | See Better. Live Brighter.",
    description: "Visit Opticare Eye Hub in Niladri Vihar, Bhubaneswar.",
    images: [
      "https://res.cloudinary.com/pr4dhan/image/upload/v1795945155/opcare_vrfzv7.jpg",
    ],
  },
};

const mapsUrl = "https://maps.app.goo.gl/jG5PYUKT5oxr7Qig7";

export default function OpticarePage() {
  return (
    <main className="overflow-hidden text-stone-800 dark:text-stone-200">
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-32 sm:px-10 lg:px-16 lg:pb-24 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-700/20 bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-800 dark:border-teal-400/20 dark:bg-teal-950/40 dark:text-teal-300">
              <span className="h-2 w-2 rounded-full bg-teal-500" /> Eye care in
              Bhubaneswar
            </div>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
              Welcome to{" "}
              <span className="whitespace-nowrap text-teal-700 dark:text-teal-400">
                Opticare Eye Hub
              </span>
            </h1>
            <p className="mt-7 text-xl font-semibold text-stone-700 dark:text-stone-300 sm:text-2xl">
              See better. Live brighter.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-stone-600 dark:text-stone-400 sm:text-lg">
              A place for thoughtful eye care, right here in Niladri Vihar. Get
              in touch to plan your visit and take the next step toward clearer
              vision.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="tel:+917978641851"
                className="inline-flex items-center gap-3 rounded-full bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-stone-950 dark:hover:bg-teal-400"
              >
                <Phone size={16} /> Call the clinic <ArrowRight size={16} />
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-6 py-3.5 text-sm font-semibold transition hover:border-teal-600 hover:text-teal-700 dark:border-stone-700 dark:bg-stone-900/60 dark:hover:text-teal-400"
              >
                <MapPin size={16} /> Get directions
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-teal-400/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-4xl border border-stone-200 bg-stone-100 shadow-xl shadow-stone-900/10 dark:border-stone-800 dark:bg-stone-900">
              <ClinicGallery />
              <div className="flex items-center justify-between gap-4 bg-white p-5 dark:bg-stone-900 sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
                    Your neighbourhood eye hub
                  </p>
                  <p className="mt-1 font-semibold">Opticare Eye Hub</p>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open in Maps"
                  className="inline-flex rounded-full bg-teal-50 p-3 text-teal-700 transition duration-200 ease-in-out
                  hover:bg-teal-100 hover:text-teal-900 hover:scale-105
                  dark:bg-teal-950 dark:text-teal-400 dark:hover:bg-teal-900 dark:hover:text-teal-300"
                >
                  <MapPin size={24} />
                </a>
                {/* <a href={mapsUrl} target="_blank" rel="noreferrer" className="rounded-full bg-teal-50 p-3 text-teal-700 transition hover:border-stone-300 hover:text-stone-300 dark:bg-teal-950 dark:text-teal-400"><MapPin size={24} /></a> */}
              </div>
            </div>
          </div>
        </div>
        <a
          href="#visit"
          className="mt-14 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500 lg:inline-flex"
        >
          <ArrowDown size={16} /> Plan your visit
        </a>
      </section>

      <section
        id="visit"
        className="border-y border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-950/70"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
              Here for your eyes
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Let’s make your visit easy.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-stone-600 dark:text-stone-400">
              Whether you have a question or would like to plan a consultation,
              our team is just a call away.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 p-6 dark:border-stone-800">
              <Clock3 className="text-teal-700 dark:text-teal-400" size={22} />
              <h3 className="mt-5 font-semibold">Clinic hours</h3>
              <p className="mt-2 text-lg font-medium">11:00 AM – 9:00 PM</p>
              <p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
                Call ahead to confirm availability.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 p-6 dark:border-stone-800">
              <MapPin className="text-teal-700 dark:text-teal-400" size={22} />
              <h3 className="mt-5 font-semibold">Find us</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-400">
                In front of Buddha Jayanti Park, Niladri Vihar,
                Chandrasekharpur, Bhubaneswar, Odisha 751021
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
              >
                Open in Google Maps <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="grid gap-8 rounded-4xl bg-stone-900 p-8 text-white dark:bg-teal-950 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
              We’re here to help
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Let’s look after your vision.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-stone-300">
              Call or email Opticare Eye Hub to ask about your visit. You can
              also follow along on social media.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <a
              href="tel:+917978641851"
              className="text-2xl font-semibold tracking-tight hover:text-teal-300"
            >
              +91 79786 41851
            </a>
            <a
              href="mailto:opticareeyehub@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-stone-300 hover:text-white"
            >
              <Mail size={16} /> opticareeyehub@gmail.com
            </a>
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/opticareeyehub/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm hover:bg-white/10"
              >
                <FaInstagram /> Instagram <ArrowUpRight size={14} />
              </a>
              <a
                href="https://www.facebook.com/p/Opticare-Eye-Hub-61595544686923/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm hover:bg-white/10"
              >
                <FaFacebookF /> Find us on Facebook <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-stone-500">
          Looking for Dr Anuradha Pradhan’s visiting schedule?{" "}
          <Link
            href="/appointment#opticare-booking"
            className="font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            View appointments
          </Link>
        </p>
      </section>
      <Footer />
    </main>
  );
}
