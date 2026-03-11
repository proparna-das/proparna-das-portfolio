import { Playfair_Display, Special_Elite } from "next/font/google";

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
});
