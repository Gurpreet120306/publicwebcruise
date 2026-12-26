"use client";

import { useEffect } from "react";

// Interface occasions are activated by local month/day. Add approved dates here.
const occasions: { date: string; name: string }[] = [];

export function Atmosphere() {
  useEffect(() => {
    const root = document.documentElement;
    function setCoast() {
      const weather = root.dataset.weather;
      const light = root.dataset.light ?? "day";
      const variant = weather && weather !== "clear" ? weather : root.dataset.wind ? "wind" : light;
      document.querySelectorAll<HTMLPictureElement>("[data-coast]").forEach(picture => {
        if (picture.dataset.variant === variant) return;
        picture.dataset.variant = variant;
        const deferred = picture.hasAttribute("data-deferred");
        picture.querySelector("source")?.setAttribute(deferred ? "data-srcset" : "srcset", `/assets/${variant}-768.webp`);
        picture.querySelector("img")?.setAttribute(deferred ? "data-src" : "src", `/assets/${variant}-1536.webp`);
      });
    }
    function setLight() {
      const now = new Date();
      const hour = now.getHours();
      root.dataset.light = hour >= 19 || hour < 5 ? "night" : hour < 8 ? "sunrise" : hour < 17 ? "day" : "sunset";
      const date = [now.getMonth() + 1, now.getDate()].map(part => String(part).padStart(2, "0")).join("-");
      setCoast();
      root.dataset.occasion = occasions.find(occasion => occasion.date === date)?.name ?? "";
    }
    setLight();
    const controller = new AbortController();
    function setWeather() {
      fetch("/api/weather", { signal: controller.signal }).then(response => response.ok && response.json()).then(weather => {
        root.dataset.weather = weather?.condition ?? "clear";
        root.dataset.wind = weather?.wind ? "strong" : "";
        setCoast();
      }).catch(() => {});
    }
    setWeather();
    const light = window.setInterval(setLight, 60_000);
    const weather = window.setInterval(setWeather, 20 * 60_000);
    return () => {
      controller.abort();
      clearInterval(light);
      clearInterval(weather);
    };
  }, []);
  return null;
}
