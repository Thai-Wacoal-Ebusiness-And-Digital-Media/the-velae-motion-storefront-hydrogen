import {ErrorPage} from './ErrorPage';
import {FeaturedSection} from './FeaturedSection';

export function GenericError({
  error,
}: {
  error?: {message: string; stack?: string};
}) {
  if (error) {
    // eslint-disable-next-line no-console
    console.error(error);
  }

  return (
    <>
      <ErrorPage
        code="500"
        eyebrow="Something went wrong"
        heading="Something’s not right here."
        description="We hit an error while loading this page. Try again in a moment, or head back and take another route."
      >
        {/*
          Remix only serialises the stack in development, so this stays out of
          the way of shoppers while remaining useful locally.
        */}
        {(error?.stack || error?.message) && (
          <details className="mt-12 max-w-full">
            <summary
              className="cursor-pointer text-[#1C1A17]/40 text-xs uppercase tracking-[0.15em]"
              style={{fontFamily: '"Hanken Grotesk", sans-serif'}}
            >
              Technical details
            </summary>
            <pre
              className="mt-4 p-5 rounded-lg bg-[#1C1A17]/[0.04] text-[#1C1A17]/70 text-xs leading-relaxed overflow-auto max-w-full"
              dangerouslySetInnerHTML={{
                __html: error.stack
                  ? addLinksToStackTrace(error.stack)
                  : escapeHtml(error.message),
              }}
            />
          </details>
        )}
      </ErrorPage>
      <FeaturedSection />
    </>
  );
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function addLinksToStackTrace(stackTrace: string) {
  return stackTrace?.replace(
    /^\s*at\s?.*?[(\s]((\/|\w\:).+)\)\n/gim,
    (all, m1) =>
      all.replace(
        m1,
        `<a href="vscode://file${m1}" class="hover:underline">${m1}</a>`,
      ),
  );
}
