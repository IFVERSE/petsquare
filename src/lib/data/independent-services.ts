export type ServiceListing = {
  id: string;
  slug: string;
  name: string;
  category: string;
  city: string;
  website: string;
  independent?: true;
};

export const independentServices: ServiceListing[] = [
  { id: "directory:breitensee", slug: "breitensee", name: "Kleintierzentrum Breitensee", category: "veterinary", city: "Vienna", website: "https://vet-breitensee.at/", independent: true },
  { id: "directory:strauss", slug: "hundesalon-strauss", name: "Hundesalon Strauss", category: "grooming", city: "Vienna", website: "https://hundesalon-strauss.at/", independent: true },
  { id: "directory:breitenlee", slug: "hundeschule-breitenlee", name: "Hundeschule Breitenlee", category: "training", city: "Vienna", website: "https://hundeschule-breitenlee.at/contact/", independent: true },
  { id: "directory:dog-city", slug: "dog-city", name: "Dog City Tierpension", category: "boarding", city: "Kopfstetten", website: "https://www.dogcity.at/", independent: true },
];
