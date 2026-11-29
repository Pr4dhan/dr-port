"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  { src: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T8nh7lguiAjlaNqVroAD1PBP8WtP0X5P3a8ehfMC2_0peu1GjnrdwNsjUkax0ABxs6kykl7iPOR3VhBz8ZUVlWbYUHkXrkH2MZIZ7lElRIBWf80KRNv46F-YBYa_2lCPMf9Z_sAQiBO0A=w1200-h1600-k-no", alt: "Exterior of Opticare Eye Hub" },
  { src: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QmT6O5so4WPYgd_NQWYT7Ht3xqYuFvlS8Jv56so_HDC8wTEl1ksqgicSVwgcockCPBwjLM09LIhCXnHrPbCKjx8czOMN95lZCq-w0urwDoYT0kWvufVyXigiTf9vmxHWxbEwCc5WDONzD9=w1200-h900-k-no", alt: "Eyewear display inside Opticare Eye Hub" },
  { src: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RRpyGhu_NVkpISP-MGJSxCvYqK7jUZ8iDq36s-Y_FESUScvz180uD9OCtiD-o8EjF_kXHuY9CFcsMItTyj2UfBwVhyjuw8ajAdsceCisQlBV14ha1-nrC0u88KiuGzV6o4TdjiqxfWtm3F=w1200-h1600-k-no", alt: "Glasses on display inside Opticare Eye Hub" },
  { src: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RcPEl7idwUb6K-o-KHXMRfIUi5wB5ow5GrFVD-guvakQwXlfWM4BdSz2g8-q7GjgV3W2jz7GhPmPK-3sSKS1zIsvcZr8-wvD7W26uf_g8WAbJ93tm6i8kRn579ElrpG8jMVz_92-N_68Y8=w1200-h1600-k-no", alt: "Eye examination room at Opticare Eye Hub" },
  { src: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SiqCT-v-G-zi2rvDjSwzHd9w6YcJzVz8AROCwWFnOb4Oh-BlnkitX7vzJYwbqpPb3sI-C1xL9XzEUDzlVe_7Rpu-VEjH_C6_aOB22bdnKU6XsUsqbH6JqsVrV_ZjpZiaSc0bLOUUNuoRI4=w1200-h900-k-no", alt: "Opticare Eye Hub signage at night" },
];

export default function ClinicGallery() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const move = (direction: number) => {
    setPlaying(false);
    if (direction < 0) emblaApi?.scrollPrev();
    else emblaApi?.scrollNext();
  };

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActive(emblaApi.selectedScrollSnap());
    const onPointerDown = () => setPlaying(false);
    emblaApi.on("select", onSelect);
    emblaApi.on("pointerDown", onPointerDown);
    return () => { emblaApi.off("select", onSelect); emblaApi.off("pointerDown", onPointerDown); };
  }, [emblaApi]);

  useEffect(() => {
    if (!playing || !emblaApi) return;
    const timer = window.setInterval(() => emblaApi.scrollNext(), 5000);
    return () => window.clearInterval(timer);
  }, [playing, emblaApi]);

  return (
    <div aria-label="Opticare Eye Hub photo gallery" aria-roledescription="carousel">
      <div className="group relative aspect-[4/3] bg-stone-100 dark:bg-stone-800">
        <div ref={emblaRef} className="h-full overflow-hidden touch-pan-y">
          <div className="flex h-full">
            {photos.map((photo, index) => (
              <div key={photo.src} className="relative min-w-0 flex-[0_0_100%]" aria-hidden={index !== active}>
                <Image src={photo.src} alt={index === active ? photo.alt : ""} fill unoptimized priority={index === 0} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className="hidden sm:block absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/30 dark:bg-black/30 p-2 text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-white/50 dark:hover:bg-black/50"><ChevronLeft size={20} /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next photo" className="hidden sm:block absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/30 dark:bg-black/30 p-2 text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-white/50 dark:hover:bg-black/50"><ChevronRight size={20} /></button>
      </div>
      <div className="flex items-center justify-between bg-white px-5 py-3 dark:bg-stone-900 sm:px-6">
        <div className="flex gap-2" aria-label="Choose a photo">
          {photos.map((photo, index) => <button key={photo.src} type="button" onClick={() => { emblaApi?.scrollTo(index); setPlaying(false); }} aria-label={`Show photo ${index + 1}: ${photo.alt}`} aria-pressed={index === active} className={`h-2.5 w-2.5 rounded-full ${index === active ? "bg-teal-700 dark:bg-teal-400" : "bg-stone-300 dark:bg-stone-600"}`} />)}
        </div>
        <button type="button" onClick={() => setPlaying(!playing)} className="text-xs font-medium text-stone-600 hover:text-teal-700 dark:text-stone-400 dark:hover:text-teal-400">{playing ? "Pause slideshow" : "Play slideshow"}</button>
      </div>
    </div>
  );
}
