"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useTransition } from "react";
import { cn } from "@/lib/utils";
import { toggleStoreLike } from "@/lib/Like";

const MotionHeart = motion(Heart);

interface LoveStoreProps {
  storeId: string;
  initialLiked: boolean;
}

export default function LoveStore({
  storeId,
  initialLiked,
}: LoveStoreProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [isPending, startTransition] = useTransition();

  const onLike = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPending) return;

    const previousLiked = liked;
    setLiked(!previousLiked);

    startTransition(async () => {
      try {
        const res = await toggleStoreLike(storeId);
        setLiked(res.liked);
      } catch (error) {
        setLiked(previousLiked);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={onLike}
      disabled={isPending}
      aria-label={liked ? "Remove from saved stores" : "Save store"}
      aria-pressed={liked}
      className={cn(
        "absolute right-3 cursor-pointer top-3 z-20 flex h-10 w-10 items-center justify-center",
        "rounded-full border border-black/5 bg-white/95 shadow-md backdrop-blur-sm",
        "transition-all duration-200 hover:scale-110 hover:bg-white",
        "disabled:cursor-not-allowed disabled:opacity-70",
        "",
      )}
    >
      <MotionHeart
        className={cn(
          "h-5 w-5 transition-colors",
          liked ? "fill-red-500 text-red-500" : "text-gray-600 dark:text-gray-300",
        )}
        animate={{
          scale: liked ? [1, 1.35, 0.9, 1] : 1,
        }}
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
      />
    </button>
  );
}