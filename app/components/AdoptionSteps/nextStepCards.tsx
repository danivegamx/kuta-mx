import { useTranslations } from "next-intl";
import React from "react";

interface NextStepCardsProps {
  shadowed?: boolean;
}

export default function NextStepCards({
  shadowed = false,
}: NextStepCardsProps) {
  const t = useTranslations("NextSteps");

  const requirements = [
    {
      title: t("requirementOne.title"),
      description: t("requirementOne.description"),
      color: "bg-[#72A24A]",
      icon: "attach_money",
    },
    {
      title: t("requirementTwo.title"),
      description: t("requirementTwo.description"),
      color: "bg-[#6993E2]",
      icon: "moon_stars",
    },
    {
      title: t("requirementThree.title"),
      description: t("requirementThree.description"),
      color: "bg-yellow",
      icon: "card_membership",
    },
    {
      title: t("requirementFour.title"),
      description: t("requirementFour.description"),
      color: "bg-[#FA90A5]",
      icon: "favorite",
    },
  ];
  return (
    <div className="flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-col gap-3">
      {requirements.map((requirement, index) => {
        return (
          <div
            className={`rounded-xl lg:items-center flex flex-row p-4 gap-4 bg-white ${shadowed && "shadow-md"}`}
            key={index}
          >
            <div
              className={`w-14 h-14 shrink-0 flex rounded-full items-center justify-center ${requirement.color}`}
            >
              <span
                className="material-symbols-outlined text-white"
                style={{ fontSize: "36px" }}
              >
                {requirement.icon}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="font-inter font-semibold text-slate-800">
                {requirement.title}
              </h4>
              <p className="text-slate-800 font-inter">
                {requirement.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
