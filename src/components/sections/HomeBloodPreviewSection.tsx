"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOME_BLOOD_PREVIEW } from "@/data/home";
import { ActionButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { BloodModals, type BloodModalType } from "@/components/blood/BloodModals";

export function HomeBloodPreviewSection() {
  const [openModal, setOpenModal] = useState<BloodModalType>(null);

  return (
    <section className="bg-white w-full">
      <div className="container-page py-[64px] md:py-[80px]">
        <Reveal className="bg-[#fafafa] border border-[#f2f2f2] rounded-[24px] p-[20px] md:p-[24px] grid grid-cols-1 lg:grid-cols-12 gap-[28px] items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-[36px] py-[8px] md:py-[16px]">
            <div className="flex flex-col gap-[16px]">
              <Link
                href="/blood-community"
                className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#ff672c] w-fit hover:underline"
              >
                {HOME_BLOOD_PREVIEW.eyebrow}
              </Link>
              <div className="flex flex-col gap-[20px]">
                <h2 className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212] max-w-[476px]">
                  {HOME_BLOOD_PREVIEW.heading}
                </h2>
                <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[537px]">
                  {HOME_BLOOD_PREVIEW.subtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] w-full">
              <ActionButton
                variant="primary"
                size="sm"
                onClick={() => setOpenModal("request")}
                className="w-full"
              >
                {HOME_BLOOD_PREVIEW.needBloodLabel}
              </ActionButton>
              <ActionButton
                variant="white-solid"
                size="sm"
                onClick={() => setOpenModal("donor")}
                className="w-full border border-[#f2f2f2]"
              >
                {HOME_BLOOD_PREVIEW.becomeDonorLabel}
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[507px] rounded-[16px] overflow-hidden">
            <Image
              src={HOME_BLOOD_PREVIEW.image}
              alt="Startedge Blood Community awareness symbol"
              fill
              sizes="(max-width: 1024px) 100vw, 640px"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
          </div>
        </Reveal>
      </div>

      <BloodModals openModal={openModal} onClose={() => setOpenModal(null)} />
    </section>
  );
}
