import { Suspense } from 'react'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import StudySessionsOverview from '@/components/StudySessionsOverview'
import LearningTopicsPreview from '@/components/LearningTopicsPreview'
import AITipsSection from '@/components/AITipsSection'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function HomePage() {
  return (
    <div className="space-y-12 pb-12">
      <HeroSection />
      
      <section className="container">
        <Suspense fallback={<LoadingSpinner />}>
          <FeaturesSection />
        </Suspense>
      </section>

      <section className="bg-white py-12">
        <div className="container">
          <Suspense fallback={<LoadingSpinner />}>
            <StudySessionsOverview />
          </Suspense>
        </div>
      </section>

      <section className="container">
        <Suspense fallback={<LoadingSpinner />}>
          <LearningTopicsPreview />
        </Suspense>
      </section>

      <section className="bg-white py-12">
        <div className="container">
          <Suspense fallback={<LoadingSpinner />}>
            <AITipsSection />
          </Suspense>
        </div>
      </section>
    </div>
  )
}