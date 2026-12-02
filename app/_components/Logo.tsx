import Image from "next/image";

/** Dark logo has a solid navy background; the light one is transparent with navy text. CSS shows the right one. */
export default function Logo({ className, priority }: { className: string; priority?: boolean }) {
  return (
    <>
      <Image
        src="/logo-new.png"
        alt="Hansrod Technologies"
        width={1457}
        height={403}
        priority={priority}
        className={`hidden h-auto dark:block ${className}`}
      />
      <Image
        src="/logo-light.png"
        alt="Hansrod Technologies"
        width={1457}
        height={403}
        priority={priority}
        className={`h-auto dark:hidden ${className}`}
      />
    </>
  );
}
