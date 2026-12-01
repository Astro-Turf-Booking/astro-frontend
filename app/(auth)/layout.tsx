import Link from "next/link";
import { Brand } from "../components/brand";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-shell">
      <a href="#auth-main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header wrap auth-header">
        <Brand href="/home" />
        <Link className="back-button" href="/" aria-label="Back to home">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            width={20}
            height={20}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
            />
          </svg>
        </Link>
      </header>
      <main id="auth-main" className="auth-main wrap">
        {children}
      </main>
    </div>
  );
}
