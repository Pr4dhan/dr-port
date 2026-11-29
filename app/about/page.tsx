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
      <div className={"flex flex-col items-center"}>
        <div className="m-0 p-0 flex flex-col justify-center w-full text-center mb-12 xl:justify-center pt-24 text-3xl text-stone-800 dark:text-stone-200 font-bold">
          <div className="text-2xl md:text-4xl text-stone-800 dark:text-stone-200 font-semibold mb-4">
            About Me
          </div>

          <p className="text-base md:text-xl text-stone-700 dark:text-stone-300 mx-auto max-w-4xl px-4 text-justify md:text-center">
            I bring more than a decade of experience as a skilled Eye
            Specialist, delivering expert eye care to enhance vision and promote
            long-term eye health.
          </p>
        </div>
        <div className="max-w-lg sm:p-6 pb-[10px] sm:pb-[2vw] md:pb-[3vw] lg:pb-[4vw] xl:pb-[5vw] flex flex-col items-center sm:max-w-full sm:flex-row sm:justify-center space-y-4 text-3xl text-stone-800 dark:text-stone-200 font-bold">
          <div className="flex justify-center items-center w-full max-w-[320px] 2xl:max-w-[420px] sm:mr-10 xl:mr-20">
            <Image
              className="object-cover rounded-lg"
              src="https://res.cloudinary.com/pr4dhan/image/upload/v1741926104/port_ttvnzz.jpg"
              alt="Dr Anuradha Pradhan"
              width={320}
              height={320}
              layout="intrinsic"
            />
          </div>
          <div className="max-w-lg p-6 flex flex-col items-start space-y-8 bg-white dark:bg-zinc-950 rounded-lg shadow-sm dark:shadow-gray-800">
            <div className="flex flex-row justify-center items-start">
              <div className="flex justify-center items-center w-full max-w-[64px] 2xl:max-w-[64px] mr-5">
                <Image
                  className="object-cover"
                  src="https://res.cloudinary.com/pr4dhan/image/upload/v1741928833/vimsar_dsxm1v.png"
                  alt="Vimsar"
                  width={64}
                  height={64}
                  layout="intrinsic"
                />
              </div>
              <div>
                <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                  MS Opthalmology (VIMSAR)
                </div>
                <div className="text-sm font-normal whitespace-normal text-justify text-stone-700 dark:text-stone-200">
                  With over 12 years of experience, advanced ophthalmic care is
                  specialized in to ensure optimal vision and eye health, with a
                  focus on diagnosing and treating patients.
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-center items-start">
              <div className="flex justify-center items-center w-full max-w-[64px] 2xl:max-w-[64px] mt-2 mr-5">
                <Image
                  className="object-cover "
                  src="https://res.cloudinary.com/pr4dhan/image/upload/v1741928832/lvpie_dyog5b.jpg"
                  alt="Lvpie"
                  width={64}
                  height={64}
                  layout="intrinsic"
                />
              </div>
              <div>
                <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                  Super Specialization in Oculoplasty
                </div>
                <div className="text-sm font-normal whitespace-normal text-justify text-stone-700 dark:text-stone-200">
                  With about 10 years of expertise in Oculoplasty, eyelid
                  surgeries, orbital trauma management, and lacrimal disorders
                  are specialized in, ensuring both functional and aesthetic eye
                  care.
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="w-full max-w-4xl px-4 pb-12 sm:pb-16" aria-labelledby="conference-heading">
          <div className="mb-6 text-center">
            <h2 id="conference-heading" className="text-2xl font-semibold text-stone-800 dark:text-stone-200 md:text-4xl">
              Conferences &amp; Academic Events
            </h2>
            <p className="mt-3 text-base text-stone-700 dark:text-stone-300 md:text-lg">
              42nd Annual Conference of the Odisha State Ophthalmological Society, 2026
            </p>
          </div>
          <div className="grid gap-4 sm:aspect-[2/1] sm:grid-cols-[2fr_1fr] sm:gap-6">
            <Image
              src="/about/osocon-2026-stage.jpeg"
              alt="A group on stage at the 2026 Odisha State Ophthalmological Society conference"
              width={1280}
              height={960}
              sizes="(max-width: 640px) 100vw, 540px"
              className="aspect-[4/3] h-auto w-full rounded-lg object-cover shadow-sm sm:h-full sm:min-h-0"
            />
            <Image
              src="/about/osocon-2026-presentation.jpeg"
              alt="A presentation at the 2026 Odisha State Ophthalmological Society conference"
              width={720}
              height={1280}
              sizes="(max-width: 640px) 100vw, 203px"
              className="h-auto w-full rounded-lg shadow-sm sm:h-full sm:min-h-0 sm:object-cover sm:object-center"
            />
          </div>
        </section>
        <div className="w-full max-w-4xl mx-auto aspect-video my-4 sm:my-0">
          <iframe
            className="w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/YQ7CdZGyfXE?start=134&rel=0&modestbranding=1&controls=1&iv_load_policy=3&disablekb=1&playsinline=1"
            title="YouTube video player"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="mt-4 sm:mt-18 p-0 flex flex-col w-full min-h-auto items-center justify-center text-center xl:justify-center 2xl:justify-center text-3xl text-stone-800 dark:text-stone-200 font-bold space-y-8">
          <div className="text-2xl md:text-4xl text-stone-800 dark:text-stone-200 font-semibold">
            Research Publication
          </div>
          <p className="text-base md:text-xl text-stone-700 dark:text-stone-300 mx-auto max-w-4xl px-4 text-justify">
            I have an active presence in academics and research, with multiple
            papers published in renowned medical journals. My work focuses on
            contributing to innovation in ophthalmology.
          </p>
        </div>
        {/* corosel section */}
        <div className="m-0 p-0 max-w-[80rem] flex flex-col justify-evenly items-center">
          <div className="w-full flex items-center justify-center py-10">
            <div className="relative w-full max-w-[70rem] px-4">
              <EmblaCarousel slides={slides} />
            </div>
          </div>

          <div className="w-full relative px-[5vw] flex flex-col sm:flex-row justify-evenly items-start xl:flex-row xl:justify-center 2xl:justify-evenly gap-4 text-3xl text-stone-800 dark:text-stone-200 font-bold">
            <div className="flex flex-col items-start bg-white dark:bg-zinc-950 p-6 rounded-lg shadow-sm dark:shadow-gray-800">
              <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                Research Publication
              </div>
              <div className="text-sm font-bold text-stone-700 dark:text-stone-300">
                DOI: 2020
              </div>
              {/* <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                Oculoplasty
              </div>
              <div className="text-sm font-normal text-stone-700 dark:text-stone-200">
                LVPEI
              </div> */}
            </div>
            <div className="aspect-w-1 aspect-h-1 bg-white dark:bg-zinc-950 p-6 rounded-lg shadow-sm dark:shadow-gray-800">
              <div className="text-2xl text-stone-800 dark:text-stone-200 font-semibold">
                Infantile simple dacryops: clinicopathological correlation and
                immunocharacterization
              </div>
              <p className="text-lg text-stone-700 dark:text-stone-300 mx-auto max-w-4xl">
                Anuradha Pradhan, Devjyoti Tripathy, Ruchi Mittal
              </p>
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/32709788/"
                className="text-sm text-stone-700 dark:text-stone-300 mx-auto max-w-4xl"
                target="_blank"
              >
                https://pubmed.ncbi.nlm.nih.gov/32709788
              </a>
            </div>
          </div>
          <br />

          <div className="w-full relative px-[5vw] flex flex-col sm:flex-row justify-evenly items-start xl:flex-row xl:justify-center 2xl:justify-evenly gap-4 text-3xl text-stone-800 dark:text-stone-200 font-bold">
            <div className="flex flex-col items-start bg-white dark:bg-zinc-950 p-6 rounded-lg shadow-sm dark:shadow-gray-800">
              <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                Research Publication
              </div>
              <div className="text-sm font-bold text-stone-700 dark:text-stone-300">
                DOI: 2019
              </div>
              {/* <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                Oculoplasty
              </div>
              <div className="text-sm font-normal text-stone-700 dark:text-stone-200">
                LVPEI
              </div> */}
            </div>
            <div className="aspect-w-1 aspect-h-1 bg-white dark:bg-zinc-950 p-6 rounded-lg shadow-sm dark:shadow-gray-800">
              <div className="text-2xl text-stone-800 dark:text-stone-200 font-semibold">
                Thyroid eye disease survey: An anonymous web-based survey in the
                Indian subcontinent
              </div>
              <p className="text-lg text-stone-700 dark:text-stone-300 mx-auto max-w-4xl">
                Anuradha Pradhan, Anasua Ganguly, Milind N Naik, Akshay
                Gopinathan Nair, Savari Desai, Suryasnata Rath
              </p>
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/31821863/"
                className="text-sm text-stone-700 dark:text-stone-300 mx-auto max-w-4xl"
                target="_blank"
              >
                https://pubmed.ncbi.nlm.nih.gov/31821863
              </a>
            </div>
          </div>
          <br />

          <div className="w-full relative px-[5vw] flex flex-col sm:flex-row justify-evenly items-start xl:flex-row xl:justify-center 2xl:justify-evenly gap-4 text-3xl text-stone-800 dark:text-stone-200 font-bold ">
            <div className="flex flex-col items-start bg-white dark:bg-zinc-950 p-6 rounded-lg shadow-sm dark:shadow-gray-800">
              <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                Research Publication
              </div>
              <div className="text-sm font-bold text-stone-700 dark:text-stone-300">
                DOI: 2016
              </div>
              {/* <div className="text-xl font-bold text-stone-800 dark:text-stone-200">
                Oculoplasty
              </div>
              <div className="text-sm font-normal text-stone-700 dark:text-stone-200">
                LVPEI
              </div> */}
            </div>
            <div className="aspect-w-1 aspect-h-1 bg-white dark:bg-zinc-950 p-6 rounded-lg shadow-sm dark:shadow-gray-800">
              <div className="text-2xl text-stone-800 dark:text-stone-200 font-semibold">
                Tenzel’s: an adorable reconstruction surgery to create beautiful
                near normal eyelids.
              </div>
              <p className="text-lg text-stone-700 dark:text-stone-300 mx-auto max-w-4xl">
                Anuradha Pradhan, Ratan Deep Kumar Agrawalla, Sharmistha Behera,
                Pramod Kumar Sharma, Kanhei Charan
              </p>
              <a
                href="https://www.ijooo.org/article-details/3085/"
                className="text-sm text-stone-700 dark:text-stone-300 mx-auto max-w-4xl"
                target="_blank"
              >
                https://www.ijooo.org/article-details/3085
              </a>
            </div>
          </div>
          <br />
        </div>
      </div>

      <Footer />
    </>
  );
}
