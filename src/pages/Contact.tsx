import { SEO } from "@/components/SEO";
import { businessInfo } from "@/data/business";
import { ClippedButton } from "@/components/ClippedButton";

export function Contact() {
  return (
    <>
      <SEO 
        title="Contact Us | Cut 'n' Edge Garden Services"
        description="Get in touch for garden services in North Leeds. Send your postcode and photos for a quote."
      />
      
      <div className="pt-12 pb-20 md:pt-20 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="font-newsreader text-[42px] leading-[0.9] md:text-[56px] text-forest mb-6 tracking-tight italic font-medium">
              Tell us what needs doing.
            </h1>
            <p className="font-onest text-[17px] md:text-lg text-charcoal/80 mb-12 leading-relaxed">
              Send the postcode, describe the work and add a few photos if you can.
            </p>
            
            <div className="bg-white p-8 border border-moss/20 rounded-sm shadow-sm mb-12">
              <h2 className="font-newsreader text-2xl text-charcoal mb-6">Contact Details</h2>
              <div className="space-y-6">
                <div>
                  <p className="font-onest text-sm text-moss mb-1 uppercase tracking-wider">Telephone</p>
                  <a href={`tel:${businessInfo.telephone.replace(/\s+/g, '')}`} className="font-onest text-xl text-forest hover:text-clay transition-colors font-medium">
                    {businessInfo.telephone}
                  </a>
                </div>
                <div>
                  <p className="font-onest text-sm text-moss mb-1 uppercase tracking-wider">Email</p>
                  <a href={`mailto:${businessInfo.email}`} className="font-onest text-xl text-forest hover:text-clay transition-colors font-medium">
                    {businessInfo.email}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-newsreader text-2xl text-charcoal mb-4">Service Area</h2>
              <p className="font-onest text-charcoal/80 mb-4">
                We provide services across North Leeds, including Roundhay, Oakwood, Moortown, and Alwoodley.
              </p>
            </div>
          </div>
          
          <div>
            <div className="bg-charcoal p-8 md:p-12 text-white rounded-sm clip-diagonal-large">
              <h2 className="font-newsreader text-3xl mb-4">Request a quote</h2>
              <p className="font-onest text-limestone/80 mb-8">
                The quickest way to get an accurate quote is to use our structured form. It allows you to upload photos securely and provides us with the details we need.
              </p>
              
              <div className="space-y-4">
                <ClippedButton href="/get-a-quote" className="w-full justify-center">
                  Start quote request
                </ClippedButton>
                <p className="text-center font-onest text-sm text-limestone/60 mt-4">
                  Takes about 2 minutes to complete.
                </p>
              </div>
            </div>
            
            <div className="mt-12 text-sm font-onest text-charcoal/60 border-t border-moss/20 pt-6">
              <p className="font-medium mb-1">Company Information</p>
              <p>{businessInfo.legalName} (Company no: {businessInfo.companyNumber})</p>
              <p>Registered Office: {businessInfo.registeredOffice}</p>
              <p className="mt-2 text-clay italic">{businessInfo.officeDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
