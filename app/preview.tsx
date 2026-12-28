"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Smartphone, X } from "lucide-react";
import { asset } from "./site";

const screens = [
  { name: "Race dashboard", src: "/dashboard-ipad.png", width: 2048, height: 2732,
    alt: "Tablet dashboard showing six boats, their course and speed histories." },
  { name: "Fleet manager", src: "/fleet-manager-iphone.png", width: 1320, height: 2868,
    alt: "Phone showing three selected boats and the fleet-only filter." },
];

export function Preview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const screen = screens[index];
  function step(direction: number) {
    setIndex(current => (current + direction + screens.length) % screens.length);
  }
  return (
    <>
      <button className="btn preview" onClick={() => {setIndex(0); dialog.current?.showModal()}}>
        <Smartphone size={19}/> App preview
      </button>
      <dialog ref={dialog} aria-label="App preview" onClick={e => {
        if (e.target === dialog.current) dialog.current.close();
      }} onKeyDown={e => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
        <div className="gallery">
          <button className="close" aria-label="Close preview" onClick={() => dialog.current?.close()}><X/></button>
          <Image src={asset(screen.src)} alt={screen.alt} width={screen.width} height={screen.height} unoptimized/>
          <div className="flex items-center justify-between gap-3">
            <button aria-label="Previous screenshot" onClick={() => step(-1)}><ChevronLeft/></button>
            <span aria-live="polite">{screen.name} · {index + 1}/{screens.length}</span>
            <button aria-label="Next screenshot" onClick={() => step(1)}><ChevronRight/></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
