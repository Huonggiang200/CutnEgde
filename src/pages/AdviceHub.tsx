import { SEO } from "@/components/SEO";
import { FinalCTA } from "@/components/FinalCTA";
import { TextLink } from "@/components/TextLink";
import { articles } from "@/data/articles";
import { Link } from "react-router-dom";

export function AdviceHub() {
  return (
    <>
      <SEO 
        title="Garden Advice & Guides | Cut 'n' Edge"
        description="Practical advice for North Leeds homeowners on garden maintenance, hiring help, and understanding service costs."
      />
      
      <div className="pt-24 pb-12 md:pt-32 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-mist mb-16">
        <div className="max-w-3xl">
          <h1 className="font-newsreader text-[48px] leading-[0.9] md:text-[68px] lg:text-[76px] text-forest mb-6 italic font-medium">
            Practical garden advice
          </h1>
          <p className="font-onest text-[17px] md:text-lg text-charcoal/80 leading-relaxed mb-8">
            Guidance to help you make informed decisions about your garden, from understanding maintenance costs to preparing for a quote.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map(article => (
            <Link 
              key={article.id} 
              to={`/advice/${article.slug}`}
              className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm"
            >
              <div className="aspect-video w-full bg-mist mb-6 overflow-hidden border border-moss/20">
                 {/* Placeholder for article image */}
                 <div className="w-full h-full bg-forest/5 group-hover:bg-forest/10 transition-colors flex items-center justify-center">
                    <span className="font-newsreader text-moss/40 text-4xl">Article</span>
                 </div>
              </div>
              <div className="flex items-center gap-3 mb-3 text-xs font-onest text-moss">
                <span>{article.readingTime}</span>
                <span>&bull;</span>
                <span>{new Date(article.reviewedDate).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
              </div>
              <h2 className="font-newsreader text-2xl text-charcoal mb-3 group-hover:text-clay transition-colors">
                {article.title}
              </h2>
              <p className="font-onest text-[15px] text-charcoal/80 mb-4 flex-1">
                {article.summary}
              </p>
              <TextLink href={`/advice/${article.slug}`} showArrow>Read article</TextLink>
            </Link>
          ))}
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
