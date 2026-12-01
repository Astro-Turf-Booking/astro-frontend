import type { Metadata } from "next";
import { ProfileView } from "./profile-view";

export const metadata: Metadata = {
  title: "Profile — Turfr",
  description: "Manage your Turfr player account and match preferences.",
};

export default function ProfilePage() {
  return <ProfileView />;
}
