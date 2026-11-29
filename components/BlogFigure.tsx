import Image from "next/image";

/** Illustration inside a blog post (SVGs in public/blog, served as-is). */
export function BlogFigure({
  src,
  alt,
  caption,
  width,
  height,
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <figure className="blog-figure">
      <Image src={src} alt={alt} width={width} height={height} priority={priority} unoptimized />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
