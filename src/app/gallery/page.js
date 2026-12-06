"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "/images/Asian.webp", title: "Asian Institute Entrance" },
  {
    src: "/images/uppal-bhagayat-front-entrance.webp",
    title: "Front entrance of the Asian Institute of Allergy in Uppal Bhagayat, with the Aswini Allergy Centre sign above the gates",
    width: 1152,
    height: 1536,
  },
  {
    src: "/images/uppal-bhagayat-exterior.webp",
    title: "Exterior of the Uppal Bhagayat centre seen from the corner, with arched windows and the entrance on the left",
    width: 1285,
    height: 1536,
  },
  { src: "/images/Aswini-Allergy-Centre-Hyderabad-Achieves-National-Recognition-for-RootCause-Allergy-Management-1275x768.webp", title: "National Recognition" },
  { src: "/images/Before-and-after-treatment-of-chronic-skin-allergy-with-swelling-and-ulcers-resolved-after-immunotherapy-at-Aswini-Allergy-Centre-Hyderabad-1275x7.webp", title: "Clinical Recovery Story" },
  { src: "/images/Work shop on allegy.webp", title: "Allergy Workshop" },
  { src: "/images/World-Allergy-Foundation-Flags-Yeast-Allergy-Risks-in-Indias-HPV-Vaccine-Drive-1275x768.webp", title: "World Allergy Foundation" },
  { src: "/images/allergy-hospital-in-hyderabad.webp", title: "Hospital View" },
  { src: "/images/asianinstituteof allergy.webp", title: "Institute Facility" },
  { src: "/images/aswiniallergycentre1.webp", title: "Clinic Reception" },
  { src: "/images/aswiniallergycentre2.webp", title: "Diagnostics Lab" },
  { src: "/images/aswiniallergycentre3.webp", title: "Patient Care" },
  { src: "/images/aswiniallergycentre7.webp", title: "Specialist Wing" },
  { src: "/images/best-allergy-hospital.webp", title: "Centre of Excellence" },
  { src: "/images/event.webp", title: "Medical Conference" },
  { src: "/images/inside.webp", title: "Advanced Treatment Room" },
  { src: "/images/kcr-at-hospital.webp", title: "Dignitary Visit" },
  { src: "/images/research.webp", title: "Clinical Research" },
  { src: "/images/dr-nageswar.webp", title: "Dr. Vyakarnam" },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="h-[80px] md:h-[100px]" />

      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Visual Journey
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold font-heading text-slate-900 tracking-tight"
          >
            Institute Gallery
          </motion.h1>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, i) => (
            <motion.figure
              key={img.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="break-inside-avoid rounded-3xl overflow-hidden shadow-xl"
            >
              <Image
                src={img.src}
                alt={img.title}
                width={img.width ?? 800}
                height={img.height ?? 600}
                className="w-full h-auto object-cover"
              />
            </motion.figure>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
