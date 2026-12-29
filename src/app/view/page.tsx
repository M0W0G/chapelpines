import type { Metadata } from "next";

import { ViewProduct } from "@/components/view-product";

export const metadata: Metadata = {
  title: "View | Chapel Pines Studio",
  description:
    "An async interview platform for scholarship selection. One-time setup, then a yearly subscription from $3,600. Additional features are built to request.",
};

export default function ViewPage() {
  return <ViewProduct />;
}
