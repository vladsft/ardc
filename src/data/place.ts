/** Contact details used by the footer, the contact page and the map. */
// left empty until the association confirms its own address: ardc.ro belongs to another organisation
export const email: string = "";
export const facebookUrl = "https://www.facebook.com/profile.php?id=61581451741701";

const place =
  "Facultatea de Drept, Universitatea din București, Bulevardul Mihail Kogălniceanu 36-46, București";

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
export const mapsEmbedUrl = (language: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(place)}&hl=${language}&output=embed`;
