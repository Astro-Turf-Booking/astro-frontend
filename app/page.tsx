import { LandingInteractions, ActionButton } from "./landing-interactions";
import Link from "next/link";
import { Brand } from "./components/brand";

export default function Home() {
  return (
    <>
      <LandingInteractions />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header wrap">
        <Brand />
        <nav aria-label="Main navigation">
          <Link href="/home">Explore pitches</Link>
          <a href="#players">For players</a>
          <a href="#owners">For turf owners</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="header-actions">
          <Link
            href="/signup"
            className="inline-block rounded-3xl bg-[#234735] px-4 py-2.5 text-sm font-medium !text-white transition-colors hover:bg-[#1a3727] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#234735] focus-visible:ring-offset-2"
          >
            Sign in
          </Link>
        </div>
      </header>



      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow">LESS PLANNING. MORE PLAYING.</p>
            <h1 id="hero-heading">
              Good games
              <br />
              start with a<br />
              <span className="headline-last">
                great pitch.
                <svg viewBox="0 0 390 15" aria-hidden="true">
                  <path d="M3 10Q175-4 386 8" />
                </svg>
              </span>
            </h1>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="Illustrated football pitch with a ball and a match invitation"
          >
            <div className="art-topline">
              <span>THE GAME IS CALLING</span>
              <span>90&apos;</span>
            </div>
            <div className="pitch">
              <div className="pitch-boundary">
                <div className="halfway-line" />
                <div className="center-circle" />
                <div className="center-spot" />
                <div className="penalty-area top">
                  <i />
                </div>
                <div className="penalty-area bottom">
                  <i />
                </div>
                <div className="goal top" />
                <div className="goal bottom" />
              </div>
              <span className="player-dot player-one" />
              <span className="player-dot player-two" />
              <span className="player-dot player-three" />
              <span className="player-dot player-four" />
              <svg className="play-path" viewBox="0 0 300 300" fill="none">
                <path
                  d="M55 265C210 245 22 75 225 67"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="7 8"
                />
                <path
                  d="m213 53 18 14-18 14"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <div className="football">
                <svg viewBox="0 0 100 100">
                  <defs>
                    <radialGradient id="ballShade" cx="35%" cy="25%" r="80%">
                      <stop stopColor="#fffef3" />
                      <stop offset=".75" stopColor="#e7e6d9" />
                      <stop offset="1" stopColor="#b3b5a5" />
                    </radialGradient>
                    <clipPath id="ballClip">
                      <circle cx="50" cy="50" r="48" />
                    </clipPath>
                  </defs>
                  <circle cx="50" cy="50" r="48" fill="url(#ballShade)" />
                  <g
                    clipPath="url(#ballClip)"
                    stroke="#233c2c"
                    strokeWidth="1.1"
                  >
                    <path d="m50 29 20 14-8 24H37l-8-24Z" fill="#233c2c" />
                    <path
                      d="m50 29-3-22M70 43l24-6M62 67l13 22M37 67 22 86M29 43 8 33"
                      fill="none"
                    />
                    <path
                      d="m30 0 17 7 17-8M94 19v18l10 14M88 95 75 89 62 102M9 96l13-10-9-19L0 71M0 16l8 17-9 17"
                      fill="#233c2c"
                    />
                  </g>
                </svg>
              </div>
            </div>
            <div className="match-note">
              <div>
                Your next game?<small>Closer than you think.</small>
              </div>
            </div>
            <div className="art-bottomline">
              <span>
                A LITTLE LESS SCROLL.
                <br />A LOT MORE FOOTBALL.
              </span>
            </div>
          </div>
        </section>
        {/* <div className="game-strip wrap">
          <span>More football. Less friction.</span>
          <div>
            <span>5-a-side</span>
            <i />
            <span>7-a-side</span>
            <i />
            <span>11-a-side</span>
          </div>
          <span>One place to make it happen. </span>
        </div> */}


        
        <section
          id="players"
          className="audience-section audience-players wrap"
          data-reveal
        >
          <div className="audience-copy">
            <p className="audience-eyebrow players-eyebrow">
              <span className="audience-eyebrow-dot" aria-hidden="true" />
              FOR THE PLAYERS
            </p>
            <h2>
              The group chat has plans.
              <br />
              <span>Make them happen.</span>
            </h2>
            <p>
              No more calling around or chasing a reply. Find a pitch that fits
              your crew, pick your time, and get back to the good part.
            </p>
            <Link href="/home" className="button button-white">
              Find your next pitch <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="audience-details">
            <article>
              <span>01</span>
              <div>
                <h3>Find your local turf.</h3>
                <p>
                  Browse vetted pitches near you by format, surface, and amenities with zero guesswork.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Pick your time.</h3>
                <p>
                  Check real-time slot availability and reserve your spot in seconds.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Bring your team.</h3>
                <p>
                  Share fixture details with your crew, lace up your boots, and kick off on time.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          id="owners"
          className="audience-section audience-owners wrap"
          data-reveal
        >
          <div className="audience-copy">
            <p className="audience-eyebrow owners-eyebrow">
              <span className="audience-eyebrow-dot" aria-hidden="true" />
              FOR THE TURF OWNERS
            </p>
            <h2>
              Your turf.
              <br />
              Their next favourite
              <br />
              <span>place to play.</span>
            </h2>
            <p>
              Fill your pitch, not your to-do list. Give your turf a home on
              Turfr and keep your availability, bookings, and business in one
              place.
            </p>
            <ActionButton kind="owner" className="button button-white">
              List your turf <span aria-hidden="true">→</span>
            </ActionButton>
          </div>
          <div className="audience-details">
            <article>
              <span>01</span>
              <div>
                <h3>Get on their radar.</h3>
                <p>
                  Help local players discover what makes your pitch worth
                  playing on.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Your schedule. Your rules.</h3>
                <p>
                  Set your slots and pricing, with a dedicated space for your
                  own turf.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Keep it all together.</h3>
                <p>
                  Less admin, fewer scattered messages. More time for your
                  business.
                </p>
              </div>
            </article>
          </div>
        </section>



        {/* <section className="closing wrap" data-reveal>
          <p className="eyebrow">THERE’S ALWAYS ROOM FOR ONE MORE GAME.</p>
          <h2>See you on the pitch.</h2>
          <Link href="/home" className="button button-green">
            Let’s play{" "}
          </Link>
        </section> */}
      </main>
      <footer className="site-footer wrap">
        <Brand />
        <span>© {new Date().getFullYear()} Turfr</span>
        <a href="#">Back to top ↑</a>
      </footer>
    </>
  );
}
