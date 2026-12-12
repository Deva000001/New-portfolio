import Image from 'next/image';
import type { BeyondImage } from '@/content/beyond';

export function BeyondTile({ image }: { image: BeyondImage }) {
  return (
    <figure className="w-[80vw] shrink-0 snap-start sm:w-[48vw] lg:w-[34vw] xl:w-[29vw]">
      <div className="overflow-hidden border border-[var(--hairline)]">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 48vw, 30vw"
          loading="lazy"
          className="aspect-[4/5] h-auto w-full object-cover"
        />
      </div>
      {image.caption ? (
        <figcaption className="mt-3 text-sm text-[var(--muted)]">{image.caption}</figcaption>
      ) : null}
    </figure>
  );
}
