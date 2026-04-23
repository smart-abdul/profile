import { PageLayout } from "@/components/PageLayout";
import { PageHero } from "@/components/PageHero";
import { NewsGrid } from "@/components/NewsGrid";

const PressCenter = () => {
  return (
    <PageLayout>
      <PageHero
        eyebrow="PRESS CENTER"
        title="News & Stories"
        subtitle="The latest announcements, milestones and stories from IHP Logistics Oil & Gas Investment Limited."
      />
      <NewsGrid />
    </PageLayout>
  );
};

export default PressCenter;
