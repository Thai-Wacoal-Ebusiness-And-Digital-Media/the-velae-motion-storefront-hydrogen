import {Link} from '~/components/Link';

const SERIF = {fontFamily: '"Fraunces", serif', fontWeight: 380} as const;
const SANS = {fontFamily: '"Hanken Grotesk", sans-serif'} as const;

type ErrorPageProps = {
  /** Large muted numeral behind the heading, e.g. "404". */
  code?: string;
  eyebrow: string;
  heading: string;
  description: string;
  children?: React.ReactNode;
};

/**
 * Shared editorial layout for the 404 and error boundaries. Cream, airy and
 * unhurried like the rest of the storefront — an error should still feel like
 * the brand rather than a stack trace on a white page.
 */
export function ErrorPage({
  code,
  eyebrow,
  heading,
  description,
  children,
}: ErrorPageProps) {
  return (
    <section
      className="relative bg-[#F7F4EF] text-[#1C1A17] overflow-hidden"
      style={{padding: 'clamp(5rem, 12vh, 9rem) clamp(1.6rem, 3.5vw, 5rem)'}}
    >
      {code && (
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 right-0 leading-none text-[#9C6B4A]/[0.07] text-[7rem] sm:text-[12rem] lg:text-[18rem]"
          style={SERIF}
        >
          {code}
        </span>
      )}

      <div className="relative z-10 max-w-2xl">
        <p
          className="text-[#9C6B4A] text-xs uppercase tracking-[0.2em]"
          style={SANS}
        >
          {eyebrow}
        </p>

        <h1
          className="mt-5 text-3xl sm:text-4xl md:text-5xl leading-[1.1]"
          style={{...SERIF, letterSpacing: '-0.01em'}}
        >
          {heading}
        </h1>

        <p
          className="mt-6 text-[#1C1A17]/60 text-sm sm:text-base leading-relaxed max-w-md"
          style={SANS}
        >
          {description}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            to="/"
            className="bg-[#1C1A17] hover:bg-[#1C1A17]/85 text-[#F7F4EF] text-xs uppercase tracking-[0.15em] font-semibold px-8 py-3.5 rounded-full transition-colors"
          >
            Back to home
          </Link>
          <Link
            to="/products"
            className="text-[#1C1A17] text-sm border-b border-[#1C1A17]/30 hover:border-[#1C1A17] pb-0.5 transition-colors"
            style={SANS}
          >
            Browse everything
          </Link>
        </div>

        {children}
      </div>
    </section>
  );
}
