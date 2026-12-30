import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import CardMotion from "@/components/layout/CardMotion";
import PageMotion from "@/components/layout/PageMotion";
import "./globals.css";
import "./editorial.css";
import "./scroll-effects.css";
import "./hover-effects.css";
import "./service-cards.css";

export const metadata: Metadata = { title: "Bagho Handyman Services | Central Florida", description: "Veteran-owned home repair, maintenance, and renovation services across Central Florida." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header/><CardMotion/><PageMotion/><main>{children}</main><Footer/></body></html>; }





