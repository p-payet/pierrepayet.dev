import Image from 'next/image';

export function Avatar() {
  return (
    <Image
      className="size-28 shrink-0 rounded-full ring-3 ring-gray-400 ring-offset-2 ring-offset-slate-50"
      src="/pierre-payet.jpg"
      alt="Pierre Payet"
      width={303}
      height={303}
      loading="eager"
    />
  );
}
