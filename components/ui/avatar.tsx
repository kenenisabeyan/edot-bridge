"use client";

import * as React from "react";
import Image from "next/image";

export function Avatar({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#3B4D7A]/40 ${className}`}>
      {children}
    </div>
  );
}

export function AvatarImage({ src, alt = "" }: { src: string; alt?: string }) {
  return <Image src={src} alt={alt} width={40} height={40} unoptimized className="aspect-square h-full w-full object-cover" />;
}

export function AvatarFallback({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex h-full w-full items-center justify-center rounded-full bg-[#192038] text-sm font-semibold text-[#F1F4F9] ${className}`}>
      {children}
    </div>
  );
}
