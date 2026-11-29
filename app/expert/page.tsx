import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "@/components/layout/Footer";
import EmblaCarousel from "@/components/ui/EmblaCarousel";

const specialties = [
  { title: "Oculoplasty and Cosmetic Eye Surgery", image: "https://res.cloudinary.com/pr4dhan/image/upload/v1741928833/oplas_ayomhs.webp", alt: "Oculoplasty", description: "As an Oculoplasty expert, I specialize in the diagnosis and surgical treatment of eyelid, lacrimal (tear duct), and orbital disorders. My focus is on enhancing both the function and aesthetic appearance of your eyes." },
  { title: "Advanced Cataract Surgery", image: "https://res.cloudinary.com/pr4dhan/image/upload/v1741928833/catrac_hqmlm4.jpg", alt: "Cataract", description: "I perform advanced cataract surgery using techniques like phacoemulsification and premium intraocular lens implants to help restore clear vision." },
  { title: "Dacryocystorhinostomy Surgery", image: "https://res.cloudinary.com/pr4dhan/image/upload/v1741928832/dcr_lhcopa.webp", alt: "DCR", description: "With experience in DCR surgery, I treat blocked tear ducts to support proper tear drainage and provide relief from excessive tearing and related discomfort." },
];

const slides = [
  { src: "https://res.cloudinary.com/pr4dhan/image/upload/c_crop,w_800,h_300,g_auto,e_improve,e_sharpen/v1767512452/1c_ecdv4z.jpg", text: "Oculoplasty Surgery" },
  { src: "https://res.cloudinary.com/pr4dhan/image/upload/c_crop,w_800,h_300,g_auto,e_improve,e_sharpen/v1767512148/1b_dt6sqm.jpg", text: "Cataract Treatment" },
  { src: "https://res.cloudinary.com/pr4dhan/image/upload/c_crop,w_800,h_300,g_auto,e_improve,e_sharpen/v1767512148/1a_jcu8ly.jpg", text: "Retina Surgery" },
];


export default function Expert() {
  return <main className="overflow-hidden text-stone-800 dark:text-stone-200">
    <section className="mx-auto max-w-7xl px-6 pb-16 pt-28 sm:px-10 lg:px-16 lg:pt-36">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">Specialist eye care</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">My Expertise</h1>
      <p className="mt-5 max-w-3xl text-base leading-8 text-stone-600 dark:text-stone-400 sm:text-lg">With over a decade of experience as an eye specialist, I focus on advanced eye care and precision surgical techniques, including Oculoplasty, Cataract and DCR surgeries.</p>
        <div className="mt-10 grid gap-5">
          {specialties.map((item, index) => <article key={item.title} className="group overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-stone-800 dark:bg-zinc-950 md:grid md:grid-cols-2">
            <div className={`relative flex items-center justify-center bg-stone-50 p-5 dark:bg-stone-900 min-h-64 md:min-h-80 ${index % 2 === 1 ? "md:order-2" : ""}`}>
              <Image src={item.image} alt={item.alt} width={500} height={350} className="h-full max-h-72 w-full object-contain" />
            </div>
            <div className={`flex flex-col justify-center p-7 sm:p-8 lg:p-12`}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">Specialist care</p>
              <h3 className={`mt-3 font-semibold leading-tight tracking-tight text-2xl sm:text-3xl`}>{item.title}</h3>
              <div className="mt-5 h-1 w-10 rounded-full bg-teal-500" />
              <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400 sm:text-base">{item.description}</p>
            </div>
          </article>)}
        </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16"><EmblaCarousel slides={slides} /><Link href="/appointment" className="mt-10 inline-flex items-center gap-3 rounded-full bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-stone-950">Plan your visit <ArrowRight size={16} /></Link></section>
    <Footer />
  </main>;
}
