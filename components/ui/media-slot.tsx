import Image from "next/image";
import type { ReactNode } from "react";
import { photoFor } from "@/lib/content/media";

export function MediaSlot({
  label,
  src,
  alt = "",
  className = "",
  children,
}: {
  label: string;
  src?: string;
  alt?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden border border-hairline-faint bg-surface ${className}`}>
      <Image
        src={src ?? photoFor(label)}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px"
        className="object-cover"
      />
      {children ? (
        <>
          <div className="media-slot__overlay absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 w-full py-16">{children}</div>
        </>
      ) : null}
    </div>
  );
}
