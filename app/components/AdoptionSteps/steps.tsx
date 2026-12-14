import React from "react";
import { DynamicTitle } from "../DynamicTitle/dynamicTitle";
import { useTranslations } from "next-intl";
import StepCards from "./stepCards";

interface StepsProps {
  variant?: "full" | "condensed";
}

export default function Steps({ variant = "full" }: StepsProps) {
  const t = useTranslations("AdoptionSteps");
  return (
    <section
      id="adoptionSteps"
      className={`px-5 py-10 sm:px-7 sm:py-7 relative flex flex-col gap-5 max-w-7xl mx-auto w-full ${variant === "condensed" ? "justify-start bg-gradient-to-r from-[#FEE2B8] to-[#FBDFDA] rounded-lg md:p-5" : "justify-center md:px-12 md:py-10"}`}
    >
      <div
        className={`flex flex-col gap-3 ${variant === "condensed" ? "items-start" : "items-center"}`}
      >
        <DynamicTitle
          namespace={"AdoptionSteps"}
          translationKey={"title"}
          overrideColor={"text-yellow"}
        />
        <p
          className={`font-inter text-slate-800 ${variant === "condensed" ? "text-start" : "text-center max-w-xl"}`}
        >
          {t("description")}
        </p>
      </div>
      <StepCards condensed={variant === "condensed"} />
    </section>
  );
}
