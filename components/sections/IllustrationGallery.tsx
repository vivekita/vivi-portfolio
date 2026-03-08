"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import type { Illustration } from "@/lib/types";

interface IllustrationGalleryProps {
  illustrations: Illustration[];
}

export default function IllustrationGallery({ illustrations }: IllustrationGalleryProps) {
  const [selected, setSelected] = useState<number | null>(null);

  if (illustrations.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-border p-24 text-center">
        <p className="font-display text-4xl font-black text-ink/10 mb-3">Coming Soon</p>
        <p className="text-sm text-ink/30">Illustration gallery is being prepared.</p>
      </div>
    );
  }

  const handlePrev = () => {
    if (selected === null) return;
    setSelected((selected - 1 + illustrations.length) % illustrations.length);
  };

  const handleNext = () => {
    if (selected === null) return;
    setSelected((selected + 1) % illustrations.length);
  };

  return (
    <>
      <div className="columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-4 space-y-4">
        {illustrations.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4, ease: "easeOut" }}
            className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
            onClick={() => setSelected(index)}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-all duration-300" />
          </motion.div>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-4xl bg-ink border-0 p-0 overflow-hidden">
          {selected !== null && (
            <div className="relative">
              <Image
                src={illustrations[selected].src}
                alt={illustrations[selected].alt}
                width={illustrations[selected].width}
                height={illustrations[selected].height}
                className="w-full object-contain max-h-[80vh]"
              />
              <div className="absolute inset-x-0 bottom-0 flex justify-between p-4">
                <button
                  onClick={handlePrev}
                  aria-label="Previous illustration"
                  className="text-white/60 hover:text-white text-sm font-semibold transition-colors min-w-[44px] min-h-[44px] flex items-center"
                >
                  ← Prev
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next illustration"
                  className="text-white/60 hover:text-white text-sm font-semibold transition-colors min-w-[44px] min-h-[44px] flex items-center justify-end"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
