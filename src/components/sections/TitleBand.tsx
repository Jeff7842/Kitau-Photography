import { Photo } from "@/components/ui/Photo";
import { Stressed } from "@/components/ui/Heading";
import type { PhotoName } from "@/content/photos";

/** A page title on top of a photo, only as tall as the words. */
export function TitleBand({
  title,
  lead,
  photo,
  focus,
  phoneFocus,
  zoom,
}: {
  title: string;
  lead: string;
  photo: PhotoName;
  focus: [number, number];
  phoneFocus: [number, number];
  zoom?: number;
}) {
  return (
    <div className="on-photo relative overflow-hidden bg-ink text-on-photo">
      <Photo
        photo={photo}
        fill
        eager
        ratio={1440 / 225}
        focus={focus}
        phoneRatio={390 / 220}
        phoneFocus={phoneFocus}
        zoom={zoom}
        sizes="100vw"
        alt=""
      />
      <div className="absolute inset-0 bg-black/62 md:bg-transparent md:bg-linear-[90deg,rgb(0_0_0/0.82),rgb(0_0_0/0.62)_50%,rgb(0_0_0/0.22)]" />
      <div className="wrap relative pt-9 pb-10 md:pt-13 md:pb-14">
        <h1 className="type-h1 enter-rise">
          <Stressed text={title} />
        </h1>
        <p
          className="type-lead enter-rise mt-4 max-w-160"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {lead}
        </p>
      </div>
    </div>
  );
}
