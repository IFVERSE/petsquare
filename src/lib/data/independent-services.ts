export type ServiceListing = {
  id: string;
  slug: string;
  name: string;
  category: string;
  city: string;
  website: string;
  independent?: true;
  address?: string;
};

export const independentServices: ServiceListing[] = [
  { id: "directory:breitensee", slug: "breitensee", name: "Kleintierzentrum Breitensee", category: "veterinary", city: "Vienna", address: "Breitenseer Straße 16, 1140 Wien", website: "https://vet-breitensee.at/", independent: true },
  { id: "directory:strauss", slug: "hundesalon-strauss", name: "Hundesalon Strauss", category: "grooming", city: "Vienna", address: "Annie-Rosar-Weg 5, 1220 Wien", website: "https://hundesalon-strauss.at/", independent: true },
  { id: "directory:breitenlee", slug: "hundeschule-breitenlee", name: "Hundeschule Breitenlee", category: "training", city: "Vienna", address: "Friedhofweg, 1220 Wien", website: "https://hundeschule-breitenlee.at/contact/", independent: true },
  { id: "directory:dog-city", slug: "dog-city", name: "Dog City Tierpension", category: "boarding", city: "Kopfstetten", address: "Kopfstetten 96, 2305 Kopfstetten", website: "https://www.dogcity.at/", independent: true },
];
