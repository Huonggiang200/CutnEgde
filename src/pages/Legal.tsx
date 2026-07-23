import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";

export function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy | Cut 'n' Edge Garden Services" />
      <div className="pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto font-onest text-charcoal/80">
        <h1 className="font-newsreader text-4xl text-charcoal mb-8">Privacy Policy</h1>
        <div className="prose prose-onest max-w-none">
          <p className="mb-4">This is a placeholder for the company privacy policy. A genuine legal policy should be inserted here outlining how customer data, contact information, and uploaded photos are handled, stored, and processed.</p>
          <p>Important considerations for the real policy:</p>
          <ul className="list-disc pl-5 space-y-2 mt-4">
            <li>How long are garden photos retained?</li>
            <li>Where is quote enquiry data stored?</li>
            <li>Is data shared with any third parties?</li>
            <li>How can a user request data deletion?</li>
          </ul>
        </div>
      </div>
    </>
  );
}

export function Cookies() {
  return (
    <>
      <SEO title="Cookie Policy | Cut 'n' Edge Garden Services" />
      <div className="pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto font-onest text-charcoal/80">
        <h1 className="font-newsreader text-4xl text-charcoal mb-8">Cookie Policy</h1>
        <div className="prose prose-onest max-w-none">
          <p className="mb-4">This website aims to use only essential cookies necessary for functionality (such as preserving session state during form completion). If non-essential analytics or marketing cookies are implemented, a consent banner and detailed policy must be added here.</p>
        </div>
      </div>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" />
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-newsreader text-6xl text-charcoal mb-4">404</h1>
        <p className="font-onest text-xl text-charcoal/80 mb-8">We couldn't find the page you were looking for.</p>
        <Link to="/" className="font-onest text-forest font-medium border-b-2 border-forest pb-1 hover:text-clay hover:border-clay transition-colors">
          Return to the homepage
        </Link>
      </div>
    </>
  );
}
