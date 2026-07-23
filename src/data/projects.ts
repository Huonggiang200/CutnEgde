import project1Img from "@/assets/images/regenerated_image_1784804444604.jpg";
import project2Img from "@/assets/images/regenerated_image_1784804445961.jpg";
import project3Img from "@/assets/images/regenerated_image_1784804447471.jpg";

export interface Project {
  id: string;
  title: string;
  slug: string;
  locationId: string;
  serviceId: string;
  problem: string;
  result: string;
  type: 'One-off' | 'Ongoing maintenance' | 'Improvement';
  beforeImageUrl?: string;
  afterImageUrl?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Annual laurel hedge cut",
    slug: "annual-laurel-hedge-cut-alwoodley",
    locationId: "alwoodley",
    serviceId: "hedge-shrub-trimming",
    problem: "Overgrown laurel hedge encroaching on the driveway.",
    result: "Hedge reduction and shaping for an existing maintenance customer.",
    type: "Ongoing maintenance",
    beforeImageUrl: "https://images.unsplash.com/photo-1558904541-efa843a96f09?auto=format&fit=crop&q=80&w=800&h=500",
    afterImageUrl: project1Img
  },
  {
    id: "2",
    title: "Overgrown garden reset",
    slug: "overgrown-garden-reset-roundhay",
    locationId: "roundhay",
    serviceId: "garden-tidy-ups",
    problem: "Garden had been left unmanaged for several months, with heavy weed growth.",
    result: "Complete one-off clearance, establishing visible borders and a cut lawn.",
    type: "One-off",
    beforeImageUrl: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&q=80&w=800&h=500",
    afterImageUrl: project2Img
  },
  {
    id: "3",
    title: "Fresh turf installation",
    slug: "fresh-turf-installation-moortown",
    locationId: "moortown",
    serviceId: "turfing",
    problem: "Patchy, moss-heavy lawn that was beyond simple repair.",
    result: "Ground levelled and fresh turf laid for an immediate clean finish.",
    type: "Improvement",
    beforeImageUrl: "https://images.unsplash.com/photo-1588684534440-9a2c3fb6681d?auto=format&fit=crop&q=80&w=800&h=500",
    afterImageUrl: project3Img
  }
];
