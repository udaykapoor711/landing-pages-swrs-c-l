import FeaturesHero from "@/components/features/FeaturesHero";
import {
  FeaturesAI,
  FeaturesMore,
  FeaturesPeople,
  FeaturesPipeline,
  FeaturesProposals,
} from "@/components/features/FeaturesSections";
import { publicMetadata } from "@/lib/public-metadata";

export const metadata = publicMetadata(
  "Features",
  "Pipeline, AI insurance proposals, e-signatures, homeowner and subcontractor portals, commissions and training, in one roofing CRM.",
  "/features",
);

export default function FeaturesPage() {
  return (
    <main data-page="features" className="public-page flex-1 bg-white">
      <FeaturesHero />
      <FeaturesPipeline />
      <FeaturesProposals />
      <FeaturesPeople />
      <FeaturesAI />
      <FeaturesMore />
    </main>
  );
}
