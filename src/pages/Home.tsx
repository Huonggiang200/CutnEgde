import { SEO } from "@/components/SEO";
import { ClippedButton } from "@/components/ClippedButton";
import { TextLink } from "@/components/TextLink";
import { EvidenceStrip } from "@/components/EvidenceStrip";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { FinalCTA } from "@/components/FinalCTA";
import { services } from "@/data/services";
import { Link } from "react-router-dom";
import regeneratedImage1 from "@/assets/images/regenerated_image_1784809191675.png";
import gardenHero from "@/assets/images/garden-hero.jpg.jpg";
import gardenBefore from "@/assets/images/garden-before.png..png";

export function Home() {
  return (
    <>
      <SEO 
        title="Garden Services North Leeds" 
        description="One-off tidy-ups and regular garden maintenance for lawns, hedges, shrubs and borders, plus turfing, fencing and jet washing across North Leeds."
      />
      
      {/* 9.1 HERO */}
      <section 
        className="pt-8 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('${gardenHero}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="absolute inset-0 z-0 pointer-events-none" style={{
          background: "linear-gradient(90deg, rgba(5, 24, 15, 0.82) 0%, rgba(5, 24, 15, 0.68) 25%, rgba(5, 24, 15, 0.35) 46%, rgba(5, 24, 15, 0.08) 62%, rgba(5, 24, 15, 0) 76%)"
        }}></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto relative z-10 min-h-[400px]">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="font-onest text-[10px] sm:text-xs font-bold tracking-[0.2em] text-limestone uppercase mb-4 block">
              GARDEN SERVICES ACROSS NORTH LEEDS
            </span>
            <h1 className="font-newsreader text-[48px] leading-[0.9] md:text-[68px] lg:text-[76px] text-white mb-6 italic font-medium">
              Get your garden back in shape — <span className="text-limestone/90">and keep it that way.</span>
            </h1>
            <p className="font-onest text-[17px] md:text-lg text-white/90 mb-8 leading-relaxed max-w-xl">
              One-off tidy-ups and regular maintenance for lawns, hedges, shrubs and borders across <span className="font-bold text-white">Roundhay, Oakwood, Moortown and Alwoodley</span>.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full">
              <ClippedButton href="/get-a-quote" className="w-full sm:w-auto bg-white text-forest hover:bg-limestone">
                Show us what needs doing
              </ClippedButton>
              <TextLink href="/our-work" className="text-sm font-bold text-white underline underline-offset-8 decoration-limestone hover:text-white/80 transition-colors" showArrow={true}>
                See recent work
              </TextLink>
            </div>
            <p className="font-onest text-[11px] text-white/70 mt-6 italic">
              Add your postcode and a few photos so we can understand the job before we speak.
            </p>
          </div>
        </div>
      </section>

      {/* 9.2 EVIDENCE STRIP */}
      <EvidenceStrip />

      {/* 9.3 NEED-BASED SERVICE CHOOSER */}
      <section className="border-t border-mist mt-8 sm:mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto">
          <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-mist hover:bg-white transition-colors cursor-pointer group flex flex-col">
            <p className="font-onest text-[10px] font-bold text-clay uppercase tracking-widest mb-3">Option 01</p>
            <h3 className="font-newsreader text-2xl md:text-3xl italic text-forest mb-3">It needs a one-off reset</h3>
            <p className="font-onest text-[13px] text-moss mb-6 flex-1">For overgrown lawns, dense hedges, weeds and gardens that have become difficult to manage.</p>
            <TextLink href="/services/garden-tidy-ups" className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-forest group-hover:translate-x-2 transition-transform self-start">Bring it back under control</TextLink>
          </div>
          
          <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-mist hover:bg-white transition-colors cursor-pointer group flex flex-col">
            <p className="font-onest text-[10px] font-bold text-clay uppercase tracking-widest mb-3">Option 02</p>
            <h3 className="font-newsreader text-2xl md:text-3xl italic text-forest mb-3">It needs regular care</h3>
            <p className="font-onest text-[13px] text-moss mb-6 flex-1">Consistent attention for lawns, shrubs and borders to keep them presentable.</p>
            <TextLink href="/services/garden-maintenance" className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-forest group-hover:translate-x-2 transition-transform self-start">Explore maintenance</TextLink>
          </div>

          <div className="p-8 md:p-12 hover:bg-white transition-colors cursor-pointer group flex flex-col border-b md:border-b-0 border-mist md:border-b-0">
            <p className="font-onest text-[10px] font-bold text-clay uppercase tracking-widest mb-3">Option 03</p>
            <h3 className="font-newsreader text-2xl md:text-3xl italic text-forest mb-3">I want to improve the space</h3>
            <p className="font-onest text-[13px] text-moss mb-6 flex-1">Hard landscaping improvements including turfing, fencing and jet washing.</p>
            <TextLink href="/services" className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-forest group-hover:translate-x-2 transition-transform self-start">See outdoor improvements</TextLink>
          </div>
        </div>
      </section>

      {/* 9.4 BEFORE AND AFTER PROJECTS */}
      <section className="bg-charcoal text-limestone py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-newsreader text-4xl md:text-[56px] mb-6 tracking-tight">Judge the work by the result.</h2>
            <p className="font-onest text-lg text-limestone/80 mb-12 max-w-md">
              Compare the condition before and after, then see exactly what the job involved.
            </p>
            
            <div className="bg-forest/50 p-8 border border-white/5 clip-diagonal">
              <h3 className="font-onest font-medium text-xl text-white mb-2">Annual laurel hedge cut — Alwoodley</h3>
              <p className="font-onest text-limestone/70 mb-8">Hedge reduction and shaping for an existing maintenance customer.</p>
              <TextLink href="/our-work" className="text-white hover:text-clay focus-visible:ring-white">
                See what the job involved
              </TextLink>
            </div>
          </div>
          
          <div>
            <BeforeAfterSlider 
              beforeImage={gardenBefore}
              afterImage={regeneratedImage1}
              className="shadow-2xl aspect-video"
            />
          </div>
        </div>
      </section>

      {/* 9.6 REGULAR MAINTENANCE */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-forest text-limestone p-8 md:p-16 relative overflow-hidden clip-diagonal-large">
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-newsreader text-4xl md:text-5xl mb-6 tracking-tight text-white">Stop starting over every few months.</h2>
            <p className="font-onest text-lg text-limestone/90 mb-10 leading-relaxed">
              Regular maintenance helps keep lawns, hedges, shrubs and borders under control, so the garden does not return to the same condition after every one-off tidy.
            </p>
            <ClippedButton href="/get-a-quote" variant="secondary">
              Ask about ongoing maintenance
            </ClippedButton>
          </div>
          {/* Decorative element */}
          <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-20 pointer-events-none hidden md:block">
             <img src="https://images.unsplash.com/photo-1558904541-efa843a96f09?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover mix-blend-luminosity" alt="" />
          </div>
        </div>
      </section>

      {/* 9.7 PROCESS */}
      <section className="py-24 bg-mist/30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-newsreader text-4xl md:text-[56px] text-charcoal mb-16 tracking-tight text-center">
            From garden photos to an agreed job.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-6 left-12 right-12 h-[1px] bg-moss/30 z-0" />
            
            {[
              { title: "Tell us what needs doing", desc: "Choose the service and add your postcode." },
              { title: "Add a few photos", desc: "Photos help show the size and current condition of the garden." },
              { title: "Discuss the scope and quote", desc: "Confirm what work is required before agreeing the quote." },
              { title: "Agree the next step", desc: "Arrange the work or a site visit if one is needed." }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-forest text-limestone flex items-center justify-center font-newsreader text-2xl clip-diagonal mb-6">
                  {idx + 1}
                </div>
                <h3 className="font-onest font-medium text-xl text-charcoal mb-3">{step.title}</h3>
                <p className="font-onest text-charcoal/70 leading-relaxed text-[15px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9.8 AREAS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="font-newsreader text-4xl md:text-[56px] text-charcoal mb-6 tracking-tight">Garden services across North Leeds</h2>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['Roundhay', 'Oakwood', 'Moortown', 'Alwoodley'].map(area => (
                <div key={area} className="flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-clay"></span>
                  <span className="font-onest font-medium text-lg text-forest">{area}</span>
                </div>
              ))}
            </div>
            <p className="font-onest text-charcoal/80 mb-8 italic">
              Don’t see your area? Send your postcode and we’ll confirm whether we cover it.
            </p>
            <TextLink href="/get-a-quote">Check your postcode</TextLink>
          </div>
          <div className="flex-1 w-full bg-mist rounded-sm p-12 flex items-center justify-center min-h-[300px]">
            {/* Lightweight stylised graphic instead of heavy map */}
            <div className="relative w-full max-w-sm aspect-square border-2 border-moss/20 rounded-full flex items-center justify-center p-8">
              <div className="absolute w-full h-[1px] bg-moss/20 rotate-45"></div>
              <div className="absolute h-full w-[1px] bg-moss/20 -rotate-45"></div>
              <div className="text-center bg-mist px-4 py-2 z-10 font-newsreader text-2xl text-forest">North Leeds</div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
