'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  Code, 
  Brain, 
  Users, 
  CheckCircle, 
  Star,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react';
import HeroSection from '@/components/sections/HeroSection';
import ServicesPreview from '@/components/sections/ServicesPreview';
import FeaturedPortfolio from '@/components/sections/FeaturedPortfolio';
import BlogHighlights from '@/components/sections/BlogHighlights';
import CallToAction from '@/components/sections/CallToAction';
import UploadScreenshot from '@/components/sections/UploadScreenshot';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Preview */}
      <ServicesPreview />

      {/* Featured Portfolio */}
      <FeaturedPortfolio />

      {/* Blog Highlights */}
      <BlogHighlights />

      {/* Call to Action */}
      <CallToAction />
      <h1>Sanavide – UI Component Detector</h1>
      <UploadScreenshot />
    </div>
  );
}