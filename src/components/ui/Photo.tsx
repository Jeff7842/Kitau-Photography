import Image from "next/image";
import { photos, type PhotoName } from "@/content/photos";
import { cn } from "@/lib/cn";

type Point = [x: number, y: number];

/**
 * Works out which part of the photo to keep when the frame is a different shape.
 * `focus` is the point to centre on: [0.5, 0.3] is the middle, a bit above centre.
 */
function position(name: PhotoName, ratio: number, [fx, fy]: Point) {
  const { width, height } = photos[name];
  const own = width / height;
  const visibleX = Math.min(1, ratio / own);
  const visibleY = Math.min(1, own / ratio);
  const place = (focus: number, visible: number) =>
    visible > 0.999 ? 50 : Math.min(100, Math.max(0, ((focus - visible / 2) / (1 - visible)) * 100));
  return `${place(fx, visibleX).toFixed(1)}% ${place(fy, visibleY).toFixed(1)}%`;
}

type Props = {
  photo: PhotoName;
  /** Width divided by height of the frame, for example 3 / 4. */
  ratio?: number;
  focus?: Point;
  /** Same two values for phones, when the frame has another shape there. */
  phoneRatio?: number;
  phoneFocus?: Point;
  zoom?: number;
  /** How wide the photo is on screen, so the browser picks the smallest file that fits. */
  sizes: string;
  /** Use "" for decoration: a photo next to words that already say the same thing. */
  alt?: string;
  /** Load straight away. Only for the photo at the top of a page. */
  eager?: boolean;
  /** The frame fills its parent and `ratio` is only used for cropping. */
  fill?: boolean;
  className?: string;
};

export function Photo({
  photo,
  ratio = photos[photo].width / photos[photo].height,
  focus = [0.5, 0.5],
  phoneRatio,
  phoneFocus,
  zoom,
  sizes,
  alt = photos[photo].alt,
  eager,
  fill,
  className,
}: Props) {
  const wide = position(photo, ratio, focus);
  const narrow = position(photo, phoneRatio ?? ratio, phoneFocus ?? focus);
  return (
    <div
      data-photo
      className={cn("overflow-hidden bg-soft", fill ? "absolute inset-0" : "relative", className)}
      style={fill ? undefined : { aspectRatio: ratio }}
    >
      <Image
        src={`/photos/${photo}.webp`}
        alt={alt}
        fill
        sizes={sizes}
        preload={eager}
        fetchPriority={eager ? "high" : undefined}
        className="object-cover object-(--narrow) md:object-(--wide)"
        style={
          {
            "--wide": wide,
            "--narrow": narrow,
            ...(zoom && { scale: zoom, transformOrigin: wide }),
          } as React.CSSProperties
        }
      />
    </div>
  );
}
