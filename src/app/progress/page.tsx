import type { Metadata } from "next";
import { ProgressDashboard } from "./ProgressDashboard";

export const metadata: Metadata = { title: "Your progress" };

export default function ProgressPage() {
  return <ProgressDashboard />;
}
