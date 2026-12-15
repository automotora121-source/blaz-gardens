/** Loader de next/image: apunta a las versiones que genera scripts/make-images.mjs */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = src.match(/^\/blaz\/(.+)\.(webp|jpe?g|png)$/i);
  return match ? `/_img/${match[1]}-${width}.webp` : `${src}?w=${width}`;
}
