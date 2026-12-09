import type { Metadata } from "next";
import NotFoundContent from "../components/client/common/NotFoundContent";

export const metadata: Metadata = {
  title: "Page Not Found | PMK Group",
  description: "The page you are looking for does not exist or has been moved.",
};

// notFound() called from a page inside the (user) layout
export default function NotFound() {
  return <NotFoundContent />;
}
