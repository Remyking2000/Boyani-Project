import type { ImgHTMLAttributes } from "react";

// Keep the current view on screen while the browser selects and decodes
// the same AVIF or WebP source that will be used in its replacement.
export function PreparePicture({
  file,
  ready,
}: {
  file: string;
  ready: () => void;
}) {
  return (
    <Picture
      key={file}
      file={file}
      alt=""
      hidden
      onLoad={({ currentTarget }) => {
        const finish = () => {
          if (currentTarget.isConnected) ready();
        };
        currentTarget.decode().then(finish, finish);
      }}
      onError={ready}
    />
  );
}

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
