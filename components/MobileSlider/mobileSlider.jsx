"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import styles from "./mobileSlider.module.css";

const DESKTOP_QUERY = "(min-width: 951px)";
const AUTO_PLAY_DELAY_MS = 4000;

export default function MobileSlider({ children, layout = "wrap", label }) {
  const t = useTranslations("slider");
  const slides = Children.toArray(children);
  const autoplayRef = useRef(
    Autoplay({
      delay: AUTO_PLAY_DELAY_MS,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
      stopOnFocusIn: true,
      breakpoints: {
        [DESKTOP_QUERY]: { active: false },
        "(prefers-reduced-motion: reduce)": { active: false },
      },
    }),
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      containScroll: false,
      breakpoints: {
        [DESKTOP_QUERY]: { active: false, loop: false },
      },
    },
    [autoplayRef.current],
  );
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(slides.length > 1);
  const [canNext, setCanNext] = useState(slides.length > 1);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  const restartAutoplay = useCallback(() => {
    emblaApi?.plugins()?.autoplay?.reset();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return undefined;
    sync();
    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);

    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const trackClass = layout === "row" ? styles.trackRow : styles.trackWrap;

  return (
    <div className={styles.root} role="region" aria-roledescription={t("carousel")} aria-label={label}>
      <div className={styles.viewport} ref={emblaRef}>
        <div className={trackClass}>
          {slides.map((slide) => (
            <div className={styles.slide} key={slide.key}>
              {slide}
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.controlButton}
            onClick={() => {
              emblaApi?.scrollPrev();
              restartAutoplay();
            }}
            disabled={!canPrev}
            aria-label={t("prevAria")}
          >
            <ArrowBackIosNewRoundedIcon fontSize="small" />
          </button>
          <div className={styles.dots}>
            {slides.map((slide, index) => (
              <button
                key={slide.key}
                type="button"
                className={`${styles.dot} ${index === selected ? styles.dotActive : ""}`}
                onClick={() => {
                  emblaApi?.scrollTo(index);
                  restartAutoplay();
                }}
                aria-label={t("goToAria", { index: index + 1 })}
                aria-current={index === selected ? "true" : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.controlButton}
            onClick={() => {
              emblaApi?.scrollNext();
              restartAutoplay();
            }}
            disabled={!canNext}
            aria-label={t("nextAria")}
          >
            <ArrowForwardIosRoundedIcon fontSize="small" />
          </button>
        </div>
      )}
    </div>
  );
}
