export type Evolution = {
  id: string;
  /** Before and after artwork, 1000x1123, with the time already printed on it. */
  image: string;
  /** Leave it out when the student did not allow their name to be shown. */
  name?: string;
  /** Time between the two photos, e.g. "6 meses". */
  duration: string;
  /**
   * True when the image is not a photo of a real student. The card then shows
   * an "Imagem ilustrativa" label. Remove it only for real, authorized photos.
   */
  illustrative?: boolean;
};

export const evolutions: Evolution[] = [
  {
    id: "evolution-01",
    image: "/images/evolutions/evolution-01.webp",
    name: "Rodrigo",
    duration: "6 meses",
    illustrative: true,
  },
  {
    id: "evolution-02",
    image: "/images/evolutions/evolution-02.webp",
    duration: "4 anos",
    illustrative: true,
  },
  {
    id: "evolution-03",
    image: "/images/evolutions/evolution-03.webp",
    duration: "4 anos",
    illustrative: true,
  },
  {
    id: "evolution-04",
    image: "/images/evolutions/evolution-04.webp",
    duration: "7 meses",
    illustrative: true,
  },
  {
    id: "evolution-05",
    image: "/images/evolutions/evolution-05.webp",
    duration: "7 meses",
    illustrative: true,
  },
];
