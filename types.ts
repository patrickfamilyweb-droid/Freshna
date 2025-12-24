
export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  unit: string;
  description: string;
  buttonText: string;
  features: string[];
  popular?: boolean;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  alt: string;
}

export interface Step {
  id: number;
  icon: string;
  title: string;
  description: string;
}
