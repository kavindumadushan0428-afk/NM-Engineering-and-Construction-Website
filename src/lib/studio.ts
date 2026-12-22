// Populate only with approved, publishable company material.
export const studio: {
  hours?: string;
  figures: { value: number; label: string }[];
  team: { name: string; role: string; credentials: string; photo: string }[];
  quotes: { client: string; project: string; quote: string }[];
  film?: { src: string; poster: string; captions: string };
} = { figures: [], team: [], quotes: [] };
