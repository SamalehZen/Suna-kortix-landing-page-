import Image from "next/image";

export function Logo() {
  return (
    <span className="inline-flex items-center overflow-hidden">
      <Image
        src="/logo-dark.svg"
        alt="HyperFix"
        className="h-24 w-auto dark:hidden"
        width={480}
        height={360}
      />
      <Image
        src="/logo-light.svg"
        alt="HyperFix"
        className="hidden h-24 w-auto dark:block"
        width={480}
        height={360}
      />
    </span>
  );
}
