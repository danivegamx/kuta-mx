import { useTranslations } from "next-intl";
import "./styles.sass";
import Button from "../Button";
import Image from "next/image";
import leftArrow from "../../../assets/down-left-arrow.png";
import rightArrow from "../../../assets/down-right-arrow.png";
import heroPets from "../../../assets/hero-pets.png";
import Cards from "./cards";

export default function Hero() {
  const t = useTranslations("Hero");
  return (
    <>
      <section className="md:pt-10 md:px-10 sm:pt-[30px] sm:px-[30px] flex flex-col gap-10 relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-10 sm:gap-0">
          <div className="flex flex-col gap-6 items-center sm:items-start sm:w-3/4 md:w-3/5">
            <div className="flex flex-col gap-1">
              <h4 className="text-purple font-extrabold uppercase inter text-center sm:text-start">
                Kuta
              </h4>
              <h3
                className="uppercase font-bold text-5xl text-white kulim text-center sm:text-start
                  sm:text-5xl
                  md:text-6xl lg:text-7xl"
              >
                {t("sloganP1")}{" "}
                <span className="text-purple">{t("sloganP2")}</span>
              </h3>
            </div>
            <p className="text-white font-medium text-base inter w-3/4 text-center sm:text-start">
              {t("heroText")}
            </p>
            <Button
              title={t("adoptToday")}
              variant="filled"
              link="/adopciones"
            />
          </div>
          <Image
            src={heroPets}
            width={503}
            height={567}
            alt="pets"
            className="h-[347px] w-[316px] md:hidden block sm:-ml-19"
            // style={{ height: "30px", width: "auto" }}
          />
        </div>

        <div className="md:min-h-[250px] z-10 rounded-2xl p-2.5 bg-white/15 backdrop-blur-xl border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_8px_24px_rgba(0,0,0,0.12)]">
          <Cards />
        </div>
        <Image
          src={heroPets}
          width={503}
          height={567}
          alt="pets"
          className="
            hidden md:block absolute right-0 z-0
            md:top-32 md:w-[370px] md:h-auto
            lg:top-0 lg:w-[503px] lg:h-[567px]
          "
        />
      </section>
    </>
  );
}
