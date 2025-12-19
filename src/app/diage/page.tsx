import type { Metadata } from "next";
import DiageClient from "./DiageClient";

export const metadata: Metadata = {
  title: "Upload medical imagery to diag image",
  description:
    "Securely stage radiology studies, ultrasound captures, and pathology slides before routing them to your U.S. partners.",
  alternates: { canonical: "https://diagimage.com/diage" },
};

export default function DiagePage() {
  return <DiageClient />;
}
