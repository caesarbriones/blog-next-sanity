"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface LikeButtonProps {
  slug: string;
  initialLikes: number;
}

export default function LikeButton({ slug, initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Verificar si el usuario ya dio like al cargar
  useEffect(() => {
    const likedPosts = JSON.parse(localStorage.getItem("likedPosts") || "{}");
    setIsLiked(likedPosts[slug] || false);
  }, [slug]);

  const handleLike = async () => {
    if (isLoading || isLiked) return;

    setIsLoading(true);
    
    try {
      const response = await fetch(`/api/likes/${slug}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setLikes(data.likes);
        setIsLiked(true);
        
        // Guardar en localStorage para evitar likes múltiples
        const likedPosts = JSON.parse(localStorage.getItem("likedPosts") || "{}");
        likedPosts[slug] = true;
        localStorage.setItem("likedPosts", JSON.stringify(likedPosts));
        
        router.refresh();
      }
    } catch (error) {
      console.error("Error al dar like:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={isLoading || isLiked}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs transition-colors ${
        isLiked
          ? "border-red-500 bg-red-500 text-white"
          : "border-border bg-background text-foreground hover:border-foreground/30"
      } ${isLoading ? "cursor-not-allowed opacity-60" : ""}`}
    >
      <span className="text-sm">
        {isLiked ? "❤️" : "🤍"}
      </span>
      
      <span className="font-mono">
        {likes}
      </span>
    </button>
  );
}
