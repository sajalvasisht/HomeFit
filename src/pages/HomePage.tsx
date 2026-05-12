import { HeroBright } from '../components/home/HeroBright'
import { PersonalizedPlanBento } from '../components/home/PersonalizedPlanBento'
import { ProgressionTreeSection } from '../components/home/ProgressionTreeSection'
import { EquipmentIntelBento } from '../components/home/EquipmentIntelBento'
import { SplitsShowcase } from '../components/home/SplitsShowcase'
import { CommunityVibesSection } from '../components/home/CommunityVibesSection'

/**
 * Homepage flow: hero → equipment → personalized plan → progression → splits → community.
 */
export function HomePage() {
  return (
    <>
      <HeroBright />
      <EquipmentIntelBento />
      <PersonalizedPlanBento />
      <ProgressionTreeSection />
      <SplitsShowcase />
      <CommunityVibesSection />
    </>
  )
}
