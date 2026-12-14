import Image from "next/image";
import React from "react";
import yellowPerson from "../../../assets/yellowPersonDog.png";
import { DynamicTitle } from "../DynamicTitle/dynamicTitle";
import { useTranslations } from "next-intl";
import NextStepCards from "./nextStepCards";

interface NextStepsProps {
  simplified?: boolean;
}

export default function NextSteps({ simplified = false }: NextStepsProps) {
  const t = useTranslations("NextSteps");
  return (
    <section
      id="nextSteps"
      className="px-5 py-10 sm:px-7 sm:py-7 md:px-12 md:py-10"
    >
      <div
        className={`p-5 md:p-10 rounded-xl items-center flex flex-col md:flex-col lg:flex-row gap-10 max-w-7xl mx-auto lg:max-h-[670px]
        ${simplified ? "bg-white border border-dashed border-yellow" : "bg-gradient-to-br from-lightYellow to-lightPink"}`}
      >
        <div className="w-full md:w-1/2 h-full flex-1">
          <Image
            src={yellowPerson}
            alt="Man with a dog and a cat"
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-5 flex-1 shrink-0">
          <div className="flex flex-col gap-3 md:items-center lg:items-start">
            <DynamicTitle
              namespace="NextSteps"
              translationKey={"title"}
              overrideColor={"text-yellow"}
            />
            <p className="text-slate-800 font-inter text-center lg:text-start">
              {t("description")}
            </p>
          </div>
          <NextStepCards shadowed={simplified} />
        </div>
      </div>
    </section>
  );
}
