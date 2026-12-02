import { Plus_Jakarta_Sans, Archivo_Black } from "next/font/google";

import "./frontend.css";
import FrontendMotion from "./FrontendMotion";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const archivo = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

export default function FrontendLayout({ children }) {
  return (
    <div className={`frontend-site ${jakarta.variable} ${archivo.variable}`}>
      <FrontendMotion>{children}</FrontendMotion>
    </div>
  );
}
