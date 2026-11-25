"use client"

import { useState } from "react"
import Image from "next/image"
import styles from "./park-residence-gallery.module.css"
import { Images, ChevronLeft, ChevronRight } from "lucide-react"
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog"

const photos = [
  { file: "park-residence-poplocavanje", caption: "Ugradnja betonskih opločnika" },
  { file: "park-residence-staza", caption: "Popločana staza uz stambeni objekt" },
  { file: "park-residence-prilaz", caption: "Završna obrada prilaza i rubova staze" },
  { file: "uredjenje-okucnice", caption: "Uređena šetnica uz travnjak" },
]

export function ParkResidenceGallery() {
  const [index, setIndex] = useState(0)
  const photo = photos[index]
  function move(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }
  return (
    <Dialog onOpenChange={open => { if (open) setIndex(0) }}>
      <DialogTrigger asChild>
        <button type="button" className="relative aspect-[4/3] w-full focus-visible:outline-amber-500">
          <Image src="/images/radovi/park-residence-poplocavanje.jpg" alt="" fill className="object-cover object-[center_65%]" sizes="(min-width: 640px) 50vw, 100vw" />
          <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-black/80 px-4 py-2 font-semibold text-white">
            <Images size={18} aria-hidden="true" /> Otvori galeriju ({photos.length})
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className={`${styles.panel} w-[95vw] max-w-4xl p-4`} aria-describedby={undefined}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1)
          if (event.key === "ArrowRight") move(1)
        }}>
        <DialogTitle className="pr-8">Park Residence Sarajevo</DialogTitle>
        <div className="relative h-[min(60dvh,640px)] overflow-hidden rounded-lg bg-gray-950">
          <Image src={`/images/radovi/${photo.file}.jpg`} alt={photo.caption} fill className="object-contain" sizes="(min-width: 960px) 860px, 95vw" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <button type="button" aria-label="Prethodna fotografija" onClick={() => move(-1)} className="rounded-lg border p-3"><ChevronLeft /></button>
          <p aria-live="polite" className="text-center text-sm">{index + 1} / {photos.length} · {photo.caption}</p>
          <button type="button" aria-label="Sljedeća fotografija" onClick={() => move(1)} className="rounded-lg border p-3"><ChevronRight /></button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
