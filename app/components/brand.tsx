import Link from "next/link";

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand" href={href} aria-label="Turfr home">
      <span className="brand-pitch" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="brand-word">turfr</span>
    </Link>
  );
}
