import { title } from "process";
import { useTranslations } from "next-intl";
import React from "react";
import Button from "../Button";

export default function Cards() {
  const t = useTranslations("Hero");
  const steps = [
    {
      title: t("Cards.step1Title"),
      description: t("Cards.step1Description"),
      buttonText: t("Cards.seeAdoptions"),
      buttonLink: "/adopciones",
    },
    {
      title: t("Cards.step2Title"),
      description: t("Cards.step2Description"),
      buttonText: t("Cards.learnMore"),
      buttonLink: "/adopciones",
    },
    {
      title: t("Cards.step3Title"),
      description: t("Cards.step3Description"),
      buttonText: t("Cards.learnMore"),
      buttonLink: "/adopciones",
    },
  ];
  return (
    <div className="flex flex-col md:flex-row gap-2.5 h-full">
      {steps.map((step, index) => {
        return (
          <div
            key={index}
            className="p-3 rounded-2xl flex-1 gap-10 justify-between bg-white flex flex-col"
          >
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-row gap-3 items-center">
                <div className="h-11 w-11 shrink-0 rounded-full flex pr-1.5 bg-blue items-center justify-center font-caveat text-2xl leading-none text-white">
                  {index + 1}
                </div>
                <h5 className="font-kulim font-semibold text-slate-800 text-lg ">
                  {step.title}
                </h5>
              </div>
              <p className="font-inter text-slate-700">{step.description}</p>
            </div>
            <Button
              title={step.buttonText}
              link={step.buttonLink}
              variant="blueLink"
            />
          </div>
        );
      })}
    </div>
  );
}
