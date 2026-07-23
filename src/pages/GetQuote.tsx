import React, { useState, useRef } from "react";
import { SEO } from "@/components/SEO";
import { services } from "@/data/services";
import { UploadCloud, X, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4; // 4 is success

export function GetQuote() {
  const [step, setStep] = useState<Step>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    service: "",
    jobType: "",
    postcode: "",
    description: "",
    size: "",
    timing: "",
    name: "",
    telephone: "",
    email: "",
    contactMethod: "email",
    consent: false,
  });

  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleNext = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.service) newErrors.service = "Please select a service.";
      if (!formData.jobType) newErrors.jobType = "Please tell us if it's one-off or ongoing.";
      if (!formData.postcode) newErrors.postcode = "Postcode is required.";
    } else if (step === 2) {
      if (!formData.description) newErrors.description = "Please provide a brief description.";
      if (!formData.size) newErrors.size = "Please select an approximate size.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStep((s) => (s + 1) as Step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setStep((s) => Math.max(1, s - 1) as Step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Name is required.";
    if (!formData.telephone && !formData.email) {
      newErrors.contact = "Please provide either a telephone number or email address.";
    }
    if (!formData.consent) newErrors.consent = "You must agree to the privacy policy.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // In a real app, send formData and files to backend here
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles].slice(0, 5)); // Max 5 files
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Render Success
  if (step === 4) {
    return (
      <>
        <SEO title="Quote Requested | Cut 'n' Edge" />
        <div className="pt-20 pb-32 px-4 sm:px-6 max-w-2xl mx-auto text-center font-onest">
          <div className="w-20 h-20 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-10 h-10 text-forest" />
          </div>
          <h1 className="font-newsreader text-4xl text-charcoal mb-4">Thanks — your enquiry is in.</h1>
          <p className="text-lg text-charcoal/80 mb-8">
            We’ll review the details and photos, and contact you via {formData.contactMethod} to discuss the next step.
          </p>
          <div className="p-6 bg-mist border border-moss/20 rounded-sm text-sm text-charcoal/70 mb-8">
            <p className="font-medium mb-2">Integration Note (Not Production Connected)</p>
            <p>This is a functional UI prototype. Form data and file uploads currently simulate a successful submission but are not connected to a backend server. Connect this form to an API endpoint or form provider before launch.</p>
          </div>
          <a href="/" className="inline-flex items-center justify-center px-6 py-3 bg-forest text-white font-medium hover:bg-forest/90 transition-colors clip-diagonal rounded-l-md">
            Return to homepage
          </a>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO 
        title="Get a Garden Quote | North Leeds" 
        description="Request a quote for garden maintenance, tidy-ups or improvements in North Leeds. Send photos and details securely."
      />
      
      <div className="pt-12 pb-24 px-4 sm:px-6 max-w-3xl mx-auto">
        <h1 className="font-newsreader text-4xl md:text-5xl text-charcoal mb-8 text-center">
          Request a quote
        </h1>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-2">
            {[1, 2, 3].map((i) => (
              <span key={i} className={cn(
                "text-sm font-onest font-medium",
                step >= i ? "text-forest" : "text-moss/50"
              )}>
                Step {i}
              </span>
            ))}
          </div>
          <div className="h-2 w-full bg-mist rounded-full overflow-hidden">
            <div 
              className="h-full bg-forest transition-all duration-300 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-6 sm:p-10 border border-moss/20 rounded-sm shadow-sm font-onest">
          
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <h2 className="font-newsreader text-3xl text-charcoal border-b border-moss/20 pb-4">The job</h2>
              
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">What needs doing?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[...services, { id: 'multiple', name: 'More than one service', slug: '' }, { id: 'unsure', name: 'Not sure', slug: '' }].map(s => (
                    <label key={s.id} className={cn(
                      "flex items-center p-3 border rounded-sm cursor-pointer transition-colors",
                      formData.service === s.name ? "border-forest bg-forest/5" : "border-moss/20 hover:border-moss"
                    )}>
                      <input 
                        type="radio" 
                        name="service" 
                        value={s.name}
                        checked={formData.service === s.name}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        className="sr-only"
                      />
                      <span className={cn("text-[15px]", formData.service === s.name ? "text-forest font-medium" : "text-charcoal/80")}>
                        {s.name}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.service && <p className="mt-2 text-sm text-clay">{errors.service}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Is this a one-off job or ongoing?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['One-off job', 'Ongoing maintenance'].map(opt => (
                    <label key={opt} className={cn(
                      "flex items-center p-3 border rounded-sm cursor-pointer transition-colors",
                      formData.jobType === opt ? "border-forest bg-forest/5" : "border-moss/20 hover:border-moss"
                    )}>
                      <input 
                        type="radio" 
                        name="jobType" 
                        value={opt}
                        checked={formData.jobType === opt}
                        onChange={(e) => setFormData({...formData, jobType: e.target.value})}
                        className="sr-only"
                      />
                      <span className={cn("text-[15px]", formData.jobType === opt ? "text-forest font-medium" : "text-charcoal/80")}>
                        {opt}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.jobType && <p className="mt-2 text-sm text-clay">{errors.jobType}</p>}
              </div>

              <div>
                <label htmlFor="postcode" className="block text-sm font-medium text-charcoal mb-2">Postcode</label>
                <input
                  type="text"
                  id="postcode"
                  value={formData.postcode}
                  onChange={(e) => setFormData({...formData, postcode: e.target.value})}
                  className={cn(
                    "w-full sm:max-w-xs p-3 border rounded-sm focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-shadow",
                    errors.postcode ? "border-clay" : "border-moss/30"
                  )}
                  placeholder="e.g. LS8 2"
                />
                {errors.postcode && <p className="mt-2 text-sm text-clay">{errors.postcode}</p>}
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <h2 className="font-newsreader text-3xl text-charcoal border-b border-moss/20 pb-4">The garden</h2>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-charcoal mb-2">Short description of the work</label>
                <textarea
                  id="description"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className={cn(
                    "w-full p-3 border rounded-sm focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-shadow resize-y",
                    errors.description ? "border-clay" : "border-moss/30"
                  )}
                  placeholder="Briefly describe what needs doing..."
                />
                {errors.description && <p className="mt-2 text-sm text-clay">{errors.description}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Approximate garden size</label>
                <div className="flex flex-wrap gap-3">
                  {['Small', 'Medium', 'Large', 'Not sure'].map(opt => (
                    <label key={opt} className={cn(
                      "flex items-center px-4 py-2 border rounded-full cursor-pointer transition-colors",
                      formData.size === opt ? "border-forest bg-forest text-white" : "border-moss/30 text-charcoal/80 hover:border-moss"
                    )}>
                      <input 
                        type="radio" 
                        value={opt}
                        checked={formData.size === opt}
                        onChange={(e) => setFormData({...formData, size: e.target.value})}
                        className="sr-only"
                      />
                      <span className="text-[14px]">{opt}</span>
                    </label>
                  ))}
                </div>
                {errors.size && <p className="mt-2 text-sm text-clay">{errors.size}</p>}
              </div>

              <div>
                 <label htmlFor="timing" className="block text-sm font-medium text-charcoal mb-2">Preferred timing (Optional)</label>
                 <input
                  type="text"
                  id="timing"
                  value={formData.timing}
                  onChange={(e) => setFormData({...formData, timing: e.target.value})}
                  className="w-full sm:max-w-md p-3 border border-moss/30 rounded-sm focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-shadow"
                  placeholder="e.g. Next week, no rush"
                />
              </div>

              <div className="border border-dashed border-moss/40 bg-mist/50 p-6 rounded-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-base font-medium text-charcoal">Add a few photos (Recommended)</h3>
                    <p className="text-sm text-charcoal/70 mt-1">Photos help us understand the condition and likely scope before we speak.</p>
                  </div>
                  <UploadCloud className="w-6 h-6 text-moss" />
                </div>
                
                <input 
                  type="file" 
                  multiple 
                  accept="image/jpeg,image/png,image/webp" 
                  className="hidden" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
                
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 bg-white border border-moss/30 text-sm font-medium text-forest hover:bg-mist transition-colors rounded-sm shadow-sm"
                >
                  Select photos
                </button>
                <p className="text-xs text-moss mt-2">Max 5 photos. JPG, PNG or WEBP.</p>

                {files.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {files.map((file, idx) => (
                      <div key={idx} className="relative group aspect-square bg-moss/10 rounded-sm overflow-hidden border border-moss/20">
                        <img 
                          src={URL.createObjectURL(file)} 
                          alt="Preview" 
                          className="w-full h-full object-cover"
                        />
                        <button 
                          onClick={() => removeFile(idx)}
                          className="absolute top-1 right-1 bg-charcoal/80 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <h2 className="font-newsreader text-3xl text-charcoal border-b border-moss/20 pb-4">Contact details</h2>
              
              {errors.contact && (
                <div className="p-3 bg-clay/10 text-clay text-sm rounded-sm border border-clay/20">
                  {errors.contact}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className={cn(
                      "w-full p-3 border rounded-sm focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-shadow",
                      errors.name ? "border-clay" : "border-moss/30"
                    )}
                  />
                  {errors.name && <p className="mt-2 text-sm text-clay">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="telephone" className="block text-sm font-medium text-charcoal mb-2">Telephone</label>
                  <input
                    type="tel"
                    id="telephone"
                    value={formData.telephone}
                    onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                    className="w-full p-3 border border-moss/30 rounded-sm focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-shadow"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-3 border border-moss/30 rounded-sm focus:ring-2 focus:ring-forest focus:border-transparent outline-none transition-shadow"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Preferred contact method</label>
                <div className="flex gap-4">
                  {['email', 'phone'].map(method => (
                    <label key={method} className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        value={method}
                        checked={formData.contactMethod === method}
                        onChange={(e) => setFormData({...formData, contactMethod: e.target.value})}
                        className="text-forest focus:ring-forest"
                      />
                      <span className="text-[15px] capitalize text-charcoal/80">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-moss/20">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={formData.consent}
                    onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                    className="mt-1 border-moss/40 text-forest focus:ring-forest rounded-sm"
                  />
                  <span className="text-sm text-charcoal/70 leading-relaxed group-hover:text-charcoal transition-colors">
                    I agree to my details being processed to provide a quote, in accordance with the <a href="/privacy" target="_blank" className="text-forest hover:underline">Privacy Policy</a>.
                  </span>
                </label>
                {errors.consent && <p className="mt-2 text-sm text-clay">{errors.consent}</p>}
              </div>
            </div>
          )}

          {/* Form Controls */}
          <div className="mt-10 pt-6 flex items-center justify-between border-t border-moss/20">
            {step > 1 ? (
              <button 
                type="button" 
                onClick={handlePrev}
                className="px-6 py-3 text-forest font-medium hover:bg-mist rounded-sm transition-colors"
                disabled={isSubmitting}
              >
                Back
              </button>
            ) : <div />}

            {step < 3 ? (
              <button 
                type="button" 
                onClick={handleNext}
                className="px-8 py-3 bg-forest text-white font-medium hover:bg-forest/90 transition-colors clip-diagonal rounded-l-md"
              >
                Next step
              </button>
            ) : (
              <button 
                type="button" 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-8 py-3 bg-clay text-white font-medium hover:bg-clay/90 transition-colors clip-diagonal rounded-l-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting ? "Submitting..." : "Send enquiry"}
              </button>
            )}
          </div>
          
        </div>
      </div>
    </>
  );
}
