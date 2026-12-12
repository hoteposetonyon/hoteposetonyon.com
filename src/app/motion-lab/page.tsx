import "./motion-lab.css";
import type { Metadata } from "next";
import MotionLab from "@/components/motion/MotionLab";

export const metadata: Metadata = {
  title: "Motion Lab | Hotepo Setonyon",
  description: "Twenty-two motion and interaction studies exploring depth, movement, and digital experiences.",
};

export default function MotionLabPage() {
  return <main id="main-content" tabIndex={-1}><MotionLab /></main>;
}
