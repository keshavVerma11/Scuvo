import type { Metadata } from "next";
import { demoShop } from "@/lib/seed";
import ServingLine from "./ServingLine";

export const metadata: Metadata = {
  title: "Serving line · Scuvo demo",
};

export default function LinePage() {
  return <ServingLine shop={demoShop} />;
}
