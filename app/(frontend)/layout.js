import { DM_Sans, Manrope } from "next/font/google";

import "./frontend.css";
import FrontendMotion from "./FrontendMotion";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function FrontendLayout({ children }) {
  return (
    <div className={`frontend-site ${dmSans.variable} ${manrope.variable}`}>
      <FrontendMotion>{children}</FrontendMotion>
    </div>
  );
}
