export interface IdeaInput {
  productName: string
  description: string
  targetMarket: string
  notes: string
}

export interface Competitor {
  name: string
  url: string
  headline: string
  pricing: string
  negativeReview: string
}

export interface ResearchData {
  competitors: Competitor[]
  marketSize: string
  trends: string[]
}

export interface Strategy {
  proposedPrice: string
  usp: string
  positioningHeadline: string
  keyDifferentiators: string[]
  targetSegment: string
}

export interface LandingPageData {
  heroHeadline: string
  subheading: string
  ctaText: string
  pricingSnippet: string
  features: string[]
}

export interface GeneratedCode {
  html: string
  preview: LandingPageData
}
