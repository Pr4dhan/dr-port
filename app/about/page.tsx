"use client";

import Image from "next/image";
import Footer from "@/components/layout/Footer";
import EmblaCarousel from "@/components/ui/EmblaCarousel";

const slides = [
  {
    src: "https://res.cloudinary.com/pr4dhan/image/upload/c_crop,w_800,h_300,e_improve,e_sharpen/v1767498832/1c_xt01vv.jpg",
    text: "Oculoplasty Surgery",
  },
  {
    src: "https://res.cloudinary.com/pr4dhan/image/upload/c_crop,w_800,h_300,e_improve,e_sharpen/v1767498831/1ca_eigi7b.jpg",
    text: "Eye Checkup & Consultation",
  },
  {
    src: "https://res.cloudinary.com/pr4dhan/image/upload/c_crop,w_800,h_300,e_improve,e_sharpen/v1767498832/1cb_v67nuk.jpg",
    text: "Retina Surgery",
  },
  // {
  //   src: "https://res.cloudinary.com/pr4dhan/image/upload/v1741926162/s4_esktsk.svg",
  //   text: "Glaucoma Treatment",
  // },
  // {
  //   src: "https://res.cloudinary.com/pr4dhan/image/upload/v1741926160/s5_jjcldb.svg",
  //   text: "Eye Checkup & Consultation",
  // },
];

export default function Abour() {
  return (
    <>
      <div className="flex flex-col items-center text-stone-800 dark:text-stone-200">
        <section className="mx-auto w-full max-w-7xl px-6 pb-16 pt-28 sm:px-10 lg:px-16 lg:pt-36">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">About me</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Dr Anuradha Pradhan</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-stone-600 dark:text-stone-400 sm:text-lg">I bring more than a decade of experience as an eye specialist, delivering eye care to enhance vision and promote long-term eye health.</p>
          </div>
          <div className="mt-10 grid items-center gap-8 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-14">
            <Image className="w-full max-w-[320px] rounded-2xl object-cover shadow-sm" src="https://res.cloudinary.com/pr4dhan/image/upload/v1741926104/port_ttvnzz.jpg" alt="Dr Anuradha Pradhan" width={320} height={320} priority />
            <div className="grid gap-4">
              <article className="flex items-start gap-5 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-zinc-950">
                <Image className="h-14 w-14 shrink-0 object-contain" src="https://res.cloudinary.com/pr4dhan/image/upload/v1741928833/vimsar_dsxm1v.png" alt="VIMSAR" width={56} height={56} />
                <div><h2 className="text-xl font-semibold">MS Ophthalmology (VIMSAR)</h2><p className="mt-2 text-sm leading-7 text-stone-600 dark:text-stone-400">Experience in advanced ophthalmic care, with a focus on diagnosing and treating patients and supporting long-term eye health.</p></div>
              </article>
              <article className="flex items-start gap-5 rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-zinc-950">
                <Image className="h-14 w-14 shrink-0 object-contain" src="https://res.cloudinary.com/pr4dhan/image/upload/v1741928832/lvpie_dyog5b.jpg" alt="LVPEI" width={56} height={56} />
                <div><h2 className="text-xl font-semibold">Super Specialization in Oculoplasty</h2><p className="mt-2 text-sm leading-7 text-stone-600 dark:text-stone-400">Experience in eyelid surgery, orbital trauma management and lacrimal disorders, caring for both the function and appearance of the eyes.</p></div>
              </article>
            </div>
          </div>
        </section>
    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16"><p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">Beyond the clinic</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Conferences & academic events</h2><p className="mt-3 text-stone-600 dark:text-stone-400">42nd Annual Conference of the Odisha State Ophthalmological Society, 2026</p><div className="mt-8 grid gap-4 sm:aspect-[2/1] sm:grid-cols-[2fr_1fr] sm:gap-6"><Image src="/about/osocon-2026-stage.jpeg" alt="A group on stage at the 2026 Odisha State Ophthalmological Society conference" width={1280} height={960} className="aspect-[4/3] h-auto w-full rounded-2xl object-cover sm:h-full sm:min-h-0" /><Image src="/about/osocon-2026-presentation.jpeg" alt="A presentation at the 2026 Odisha State Ophthalmological Society conference" width={720} height={1280} className="h-auto w-full rounded-2xl sm:h-full sm:min-h-0 sm:object-cover" /></div></section>
        <section className="w-full border-y border-stone-200 bg-white/70 dark:border-stone-800 dark:bg-stone-950/70">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">In conversation</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">More about eye care</h2>
            <div className="mt-8 aspect-video w-full max-w-4xl overflow-hidden rounded-2xl">
              <iframe className="h-full w-full" src="https://www.youtube.com/embed/YQ7CdZGyfXE?start=134&rel=0&modestbranding=1&controls=1&iv_load_policy=3&disablekb=1&playsinline=1" title="Video featuring Dr Anuradha Pradhan" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            </div>
          </div>
        </section>
        <section className="w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">Academic work</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Research publications</h2>
          <p className="mt-4 max-w-2xl leading-7 text-stone-600 dark:text-stone-400">I have an active presence in academics and research, with papers published in medical journals and a focus on contributing to ophthalmology.</p>
          <div className="mt-8"><EmblaCarousel slides={slides} /></div>
          <div className="mt-8 grid gap-4">
            {[
              { year: "2020", title: "Infantile simple dacryops: clinicopathological correlation and immunocharacterization", authors: "Anuradha Pradhan, Devjyoti Tripathy, Ruchi Mittal", url: "https://pubmed.ncbi.nlm.nih.gov/32709788/" },
              { year: "2019", title: "Thyroid eye disease survey: An anonymous web-based survey in the Indian subcontinent", authors: "Anuradha Pradhan, Anasua Ganguly, Milind N Naik, Akshay Gopinathan Nair, Savari Desai, Suryasnata Rath", url: "https://pubmed.ncbi.nlm.nih.gov/31821863/" },
              { year: "2016", title: "Tenzel’s: an adorable reconstruction surgery to create beautiful near normal eyelids.", authors: "Anuradha Pradhan, Ratan Deep Kumar Agrawalla, Sharmistha Behera, Pramod Kumar Sharma, Kanhei Charan", url: "https://www.ijooo.org/article-details/3085/" },
            ].map((paper) => (
              <article key={paper.url} className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-zinc-950 sm:flex sm:gap-8">
                <p className="shrink-0 text-sm font-bold text-teal-700 dark:text-teal-400">{paper.year}</p>
                <div className="mt-2 sm:mt-0"><h3 className="text-lg font-semibold">{paper.title}</h3><p className="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-400">{paper.authors}</p><a href={paper.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400">Read publication ↗</a></div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
