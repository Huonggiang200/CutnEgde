import { SEO } from "@/components/SEO";
import { FinalCTA } from "@/components/FinalCTA";
import { businessInfo } from "@/data/business";
import { ClippedButton } from "@/components/ClippedButton";
import nhaImg from "@/assets/images/nhà.jpg";

export function About() {
  return (
    <>
      <SEO 
        title="About Us | Cut 'n' Edge Garden Services"
        description="A local gardening business for North Leeds. Real people, real work, and clear information about who you are contacting."
      />
      
      <div className="pt-12 pb-20 md:pt-20 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="font-newsreader text-[42px] leading-[0.9] md:text-[56px] text-forest mb-8 tracking-tight italic font-medium">
              A local gardening business should feel local.
            </h1>
            <p className="font-onest text-[17px] md:text-xl text-charcoal/80 mb-8 leading-relaxed font-medium">
              That means real people, real work around Leeds and clear information about who you are contacting.
            </p>
            
            <div className="space-y-6 font-onest text-[17px] text-charcoal/80 leading-relaxed mb-12">
              <p>
                Cut 'n' Edge Garden Services Ltd is an established company operating across North Leeds. We focus on practical, reliable garden care rather than making unrealistic promises.
              </p>
              <p>
                Whether you need a one-off reset to bring an overgrown space back under control, or regular maintenance to keep lawns and hedges sharp, our approach is straightforward.
              </p>
              <p>
                We ask for photos upfront because it respects your time. It helps us understand the scope of the job immediately, allowing us to discuss a quote or arrange a site visit with a clear idea of what is required.
              </p>
            </div>

            <div className="bg-mist p-8 border border-moss/20 rounded-sm">
              <h2 className="font-newsreader text-2xl text-charcoal mb-4">Company Details</h2>
              <div className="space-y-3 font-onest text-sm text-charcoal/80">
                <p><strong className="text-charcoal font-medium">Legal Name:</strong> {businessInfo.legalName}</p>
                <p><strong className="text-charcoal font-medium">Company Number:</strong> {businessInfo.companyNumber}</p>
                <p><strong className="text-charcoal font-medium">Registered:</strong> {businessInfo.registered}</p>
                <p><strong className="text-charcoal font-medium">Registered Office:</strong> {businessInfo.registeredOffice}</p>
                <p className="italic text-moss">{businessInfo.officeDisclaimer}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="aspect-[4/3] w-full bg-forest overflow-hidden clip-diagonal-large">
               {/* Real team/operator photo placeholder */}
               <img 
                  src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=800" 
                  alt="Garden maintenance work in progress" 
                  className="w-full h-full object-cover mix-blend-overlay opacity-80"
                />
            </div>
            <div className="aspect-video w-full bg-mist overflow-hidden border border-moss/20">
               <img 
                  src={nhaImg} 
                  alt="Completed garden in North Leeds" 
                  className="w-full h-full object-cover"
                />
            </div>
          </div>
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
