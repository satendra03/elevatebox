
import React from 'react';
import { Layout } from './layouts/Layout';
import { Hero } from './components/features/Hero';
import { CourseHighlights } from './components/features/CourseHighlights';
import { UpgradesSection } from './components/features/UpgradesSection';
import { AlumniLogos } from './components/features/AlumniLogos';
import { Testimonials } from './components/features/Testimonials';
import { CareerSteps } from './components/features/CareerSteps';
import { DoubtClarification } from './components/features/DoubtClarification';
import { PlacementStats } from './components/features/PlacementStats';
import { HiringPartners } from './components/features/HiringPartners';
import { VideoTestimonials } from './components/features/VideoTestimonials';
import { LearnerExperiences } from './components/features/LearnerExperiences';
import { MediaCoverage } from './components/features/MediaCoverage';
import { Certification } from './components/features/Certification';
import { ComparisonTable } from './components/features/ComparisonTable';
import { Awards } from './components/features/Awards';
import { PricingSection } from './components/features/PricingSection';
import { FAQSection } from './components/features/FAQSection';

const App = () => {
    return (
        <Layout>
            <Hero />
            <CourseHighlights />
            <UpgradesSection />
            <AlumniLogos />
            <Testimonials />
            <CareerSteps />
            <DoubtClarification />
            <PlacementStats />
            <HiringPartners />
            <VideoTestimonials />
            <Certification />
            <ComparisonTable />
            <Awards />
            <PricingSection />
            <FAQSection />
            <LearnerExperiences />
            <MediaCoverage />
        </Layout>
    );
};

export default App;
