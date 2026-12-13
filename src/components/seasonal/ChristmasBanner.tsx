"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { SantaExtinguisher } from "@/components/seasonal/SantaExtinguisher";

/** Bandeau de fêtes : s'affiche jusqu'au 6 janvier 2027 inclus, puis disparaît tout seul. */
const END = new Date("2027-01-07T00:00:00+01:00").getTime();
const KEY = "misi-noel-2026-ferme";

export function ChristmasBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (Date.now() < END && localStorage.getItem(KEY) !== "1") setShow(true);
  }, []);

  if (!show) return null;

  return (
    <aside
      aria-label="Message de fêtes"
      className="fixed bottom-3 left-1/2 z-[900] flex w-[calc(100%-1.5rem)] max-w-[720px] -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/10 bg-charcoal/90 py-2.5 pr-2.5 pl-3 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl"
    >
      <SantaExtinguisher className="h-12 w-12 shrink-0" />
      <p className="min-w-0 flex-1 text-[13px] leading-5 text-white/70 md:text-sm">
        <span className="font-semibold text-white">Joyeuses fêtes !</span> Sapin, guirlandes, bougies : gardez un extincteur
        vérifié à portée de main.{" "}
        <Link href="/prestations/extincteurs" className="font-semibold text-red-light underline-offset-2 hover:underline">
          Faire vérifier mes extincteurs
        </Link>
      </p>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem(KEY, "1");
          setShow(false);
        }}
        aria-label="Fermer le message de fêtes"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl text-white/60 transition hover:bg-white/10 hover:text-white"
      >
        ×
      </button>
    </aside>
  );
}
