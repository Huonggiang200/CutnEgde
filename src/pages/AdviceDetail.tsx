import { useParams, Navigate } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/components/FinalCTA";
import { articles } from "@/data/articles";
import { services } from "@/data/services";
import { TextLink } from "@/components/TextLink";

export function AdviceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return <Navigate to="/404" replace />;
  }

  const relatedService = article.relatedServiceId 
    ? services.find(s => s.id === article.relatedServiceId) 
    : null;

  return (
    <>
      <SEO 
        title={`${article.title} | Cut 'n' Edge Advice`}
        description={article.summary}
      />
      
      <div className="pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Breadcrumbs 
          items={[
            { label: "Advice", href: "/advice" },
            { label: article.title, href: `/advice/${article.slug}` }
          ]} 
        />
        
        <article className="mt-8">
          <header className="mb-12">
            <h1 className="font-newsreader text-4xl md:text-[56px] leading-[1.1] text-charcoal mb-6 tracking-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm font-onest text-moss border-y border-moss/20 py-4">
              <span>By {article.author}</span>
              <span className="hidden sm:inline">&bull;</span>
              <span>Updated: {new Date(article.reviewedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span className="hidden sm:inline">&bull;</span>
              <span>{article.readingTime}</span>
            </div>
          </header>

          {/* Simple content rendering since it's just HTML strings in our data */}
          <div 
            className="prose prose-lg prose-headings:font-newsreader prose-headings:font-normal prose-headings:text-charcoal prose-p:font-onest prose-p:text-charcoal/80 prose-a:text-forest hover:prose-a:text-clay prose-strong:font-semibold max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {relatedService && (
            <div className="mt-16 p-8 bg-mist border border-moss/20 rounded-sm">
              <h3 className="font-newsreader text-2xl text-charcoal mb-2">Need help with {relatedService.name.toLowerCase()}?</h3>
              <p className="font-onest text-charcoal/80 mb-4">{relatedService.shortDescription}</p>
              <TextLink href={`/services/${relatedService.slug}`}>View service details</TextLink>
            </div>
          )}
        </article>
      </div>
      
      <FinalCTA />
    </>
  );
}
