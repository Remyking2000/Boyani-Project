import type { ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  file: string;
  alt: string;
  avifSet?: string;
};

export default function Picture({ file, avifSet, sizes, ...image }: Props) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={avifSet ?? "assets/" + file + ".avif"}
        sizes={sizes}
      />
      <img src={"assets/" + file + ".webp"} {...image} />
    </picture>
  );
}
