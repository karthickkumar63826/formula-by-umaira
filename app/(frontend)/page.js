import { getAllWebinars } from "@/services/webinar.service";
import HomeLanding from "./HomeLanding";

export const metadata = {
  title: "Formula by Umaira | Learn, grow, and create",
  description:
    "Explore practical courses and masterclasses from Formula by Umaira.",
};

export default async function Home() {
  let courses = [];
  try {
    const result = await getAllWebinars({
      status: "PUBLISHED",
      page: 1,
      limit: 100,
    });
    courses = result.data || [];
  } catch {
    // Keep the public landing page useful even while course data is unavailable.
  }

  return <HomeLanding courses={courses} />;
}
