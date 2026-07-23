import { useState } from "react";
import { SEO } from "@/components/SEO";
import { FinalCTA } from "@/components/FinalCTA";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { areas } from "@/data/areas";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filterOptions = ["All", "Maintenance", "Lawn", "Hedge", "Tidy-up", "Turfing", "Fencing", "Jet washing"];

  // Note: in a real app, map these filter strings to service IDs or categories to filter the projects array
  const filteredProjects = activeFilter === "All" ? projects : projects; // Simplified for demo

  return (
    <>
      <SEO 
        title="Our Work | Garden Projects in North Leeds"
        description="See recent garden maintenance, landscaping and clearance projects completed across North Leeds."
      />
      
      <div className="pt-24 pb-12 md:pt-32 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-mist mb-12">
        <div className="max-w-3xl">
          <h1 className="font-newsreader text-[48px] leading-[0.9] md:text-[68px] lg:text-[76px] text-forest mb-6 italic font-medium">
            Recent garden projects
          </h1>
          <p className="font-onest text-[17px] md:text-lg text-charcoal/80 leading-relaxed mb-8">
            Real examples of maintenance, clearance and improvement work completed for customers across North Leeds.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filterOptions.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "font-onest text-[15px] px-4 py-2 rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest",
                activeFilter === filter 
                  ? "bg-forest text-white border-forest" 
                  : "bg-transparent text-charcoal/70 border-moss/30 hover:border-moss hover:text-charcoal"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredProjects.map(project => {
            const service = services.find(s => s.id === project.serviceId);
            const area = areas.find(a => a.id === project.locationId);
            
            return (
              <div key={project.id} className="group flex flex-col">
                <div className="aspect-[4/3] w-full bg-mist mb-6 relative overflow-hidden clip-diagonal-bottom">
                  {project.afterImageUrl && (
                    <img 
                      src={project.afterImageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                  )}
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/10 transition-colors duration-300" />
                </div>
                
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-onest text-xs font-semibold uppercase tracking-wider text-clay bg-clay/10 px-2 py-1 rounded-sm">
                    {service?.name || "Service"}
                  </span>
                  <span className="font-onest text-sm text-moss">
                    {area?.name || "North Leeds"}
                  </span>
                </div>
                
                <h2 className="font-newsreader text-3xl text-charcoal mb-3 group-hover:text-clay transition-colors">
                  {project.title}
                </h2>
                
                <div className="font-onest text-[15px] text-charcoal/80 mb-4 flex-1">
                  <p className="mb-2"><strong className="font-medium text-charcoal">Problem:</strong> {project.problem}</p>
                  <p><strong className="font-medium text-charcoal">Result:</strong> {project.result}</p>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Placeholder for adding more projects via data file */}
        <div className="mt-16 p-8 border border-dashed border-moss/30 text-center rounded-sm">
          <p className="font-onest text-moss mb-2">More project examples can be added to the data file.</p>
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
