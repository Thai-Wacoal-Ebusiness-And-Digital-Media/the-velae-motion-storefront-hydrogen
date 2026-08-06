import {ErrorPage} from './ErrorPage';
import {FeaturedSection} from './FeaturedSection';

export function NotFound({type = 'page'}: {type?: string}) {
  return (
    <>
      <ErrorPage
        code="404"
        eyebrow={`${type} not found`}
        heading={`We’ve lost this ${type}.`}
        description={`We couldn’t find the ${type} you’re looking for. It may have moved, or the link may be out of date.`}
      />
      <FeaturedSection />
    </>
  );
}
