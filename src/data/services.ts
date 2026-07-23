import gardenMaintenanceImg from "@/assets/images/Garden Maintenance.jpg";
import lawnCareImg from "@/assets/images/Lawn Care.jpg";
import hedgeShrubTrimmingImg from "@/assets/images/Hedge & Shrub Trimming.jpg";
import gardenTidyUpsImg from "@/assets/images/Garden Tidy-Ups.jpg";
import borderEdgeRefreshesImg from "@/assets/images/Border & Edge Refreshes.jpg";
import turfingImg from "@/assets/images/Turfing.jpg";
import fencingImg from "@/assets/images/Fencing.jpg";
import jetWashingImg from "@/assets/images/Jet Washing.jpg";

export interface Service {
  id: string;
  name: string;
  slug: string;
  category: 'maintenance' | 'tidy' | 'improve';
  shortDescription: string;
  fullDescription: string;
  includes: string[];
  faqs: { question: string; answer: string }[];
  image?: string;
}

export const services: Service[] = [
  {
    id: "garden-maintenance",
    name: "Garden Maintenance",
    slug: "garden-maintenance",
    category: 'maintenance',
    shortDescription: "Regular care for lawns, hedges, shrubs, borders and the jobs that make a garden gradually slip out of shape.",
    fullDescription: "Consistent, scheduled visits to keep your garden under control. We handle the heavy lifting and precise clipping so your outdoor space remains presentable year-round.",
    includes: ["Lawn mowing and edging", "Weeding and border turning", "Pruning and deadheading", "Leaf clearance", "General tidying"],
    faqs: [
      { question: "Do you provide regular garden maintenance?", answer: "Yes, we offer ongoing maintenance to keep your garden in shape. (Frequency subject to agreement/availability)." },
      { question: "What should I include in my enquiry?", answer: "Please let us know your postcode, the rough size of the garden, and send a few photos of its current condition." }
    ],
    image: gardenMaintenanceImg
  },
  {
    id: "lawn-care",
    name: "Lawn Care",
    slug: "lawn-care",
    category: 'maintenance',
    shortDescription: "Professional mowing and edge definition.",
    fullDescription: "Keeping a lawn healthy and well-presented requires more than just running a mower over it. We ensure crisp edges and appropriate cutting heights.",
    includes: ["Regular mowing", "Edge definition", "Strimming around obstacles", "Clippings removal (if required)"],
    faqs: [
      { question: "Can I just get my lawn mowed?", answer: "Yes, lawn care is available as a standalone service or as part of a broader maintenance agreement." }
    ],
    image: lawnCareImg
  },
  {
    id: "hedge-shrub-trimming",
    name: "Hedge & Shrub Trimming",
    slug: "hedge-shrub-trimming",
    category: 'maintenance',
    shortDescription: "Controlled reduction, shaping and tidying of hedges and shrubs.",
    fullDescription: "Overgrown hedges can quickly make a property look unkempt and block valuable light. We bring them back into clean, straight lines or natural shapes.",
    includes: ["Height reduction", "Face trimming", "Shrub shaping", "Waste clearance"],
    faqs: [
      { question: "Do you take the cuttings away?", answer: "Waste removal details can be agreed during the quoting process. (Licensing status pending confirmation)." }
    ],
    image: hedgeShrubTrimmingImg
  },
  {
    id: "garden-tidy-ups",
    name: "Garden Tidy-ups",
    slug: "garden-tidy-ups",
    category: 'tidy',
    shortDescription: "Bring an overgrown garden back under control.",
    fullDescription: "Sometimes a garden gets away from you. A one-off reset clears the overgrowth, re-establishes borders, and gives you a manageable blank slate.",
    includes: ["Heavy weed clearance", "Overgrowth reduction", "Border re-establishment", "General clearance"],
    faqs: [
      { question: "Do you offer one-off garden tidy-ups?", answer: "Yes. Send us a few photos and your postcode, and we can discuss the scope of a one-off reset." }
    ],
    image: gardenTidyUpsImg
  },
  {
    id: "border-edge-refreshes",
    name: "Border & Edge Refreshes",
    slug: "border-edge-refreshes",
    category: 'tidy',
    shortDescription: "Redefining the lines between lawn and planting areas.",
    fullDescription: "Crisp edges instantly make a garden look professionally maintained. We cut fresh edges and clear borders to provide strong visual contrast.",
    includes: ["Half-moon edging", "Soil turning", "Weed removal from borders"],
    faqs: [],
    image: borderEdgeRefreshesImg
  },
  {
    id: "turfing",
    name: "Turfing",
    slug: "turfing",
    category: 'improve',
    shortDescription: "Laying fresh turf for a clean, instant lawn.",
    fullDescription: "When a lawn is beyond repair or you have a newly cleared area, we prepare the ground and lay fresh, healthy turf for an immediate result.",
    includes: ["Old lawn removal", "Soil preparation and levelling", "Professional turf laying", "Initial watering advice"],
    faqs: [],
    image: turfingImg
  },
  {
    id: "fencing",
    name: "Fencing",
    slug: "fencing",
    category: 'improve',
    shortDescription: "Repairs and installation of garden fencing.",
    fullDescription: "Secure boundaries and improved privacy with practical, sturdy fencing solutions.",
    includes: ["Panel replacement", "Post repairs", "New fence installation", "Gate fitting"],
    faqs: [],
    image: fencingImg
  },
  {
    id: "jet-washing",
    name: "Jet Washing",
    slug: "jet-washing",
    category: 'improve',
    shortDescription: "Cleaning patios, driveways and hard surfaces.",
    fullDescription: "Removing built-up grime, algae and moss from hard landscaping to restore safety and appearance.",
    includes: ["Patio cleaning", "Driveway washing", "Path clearance"],
    faqs: [],
    image: jetWashingImg
  }
];
