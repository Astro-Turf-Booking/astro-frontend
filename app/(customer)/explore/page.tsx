import type { Metadata } from "next";
import { ExploreView } from "./explore-view";

export const metadata: Metadata = {
  title: "Explore Pitches — Turfr",
  description: "Discover and search for available football turfs across Ghana.",
};

export default function ExplorePage() {
  return <ExploreView />;
}
