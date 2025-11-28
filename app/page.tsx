'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Lightbulb, Code, Copy, Check, Loader2, AlertCircle } from 'lucide-react'

interface IdeaInput {
  productName: string
  description: string
  targetMarket: string
  notes: string
}

interface Competitor {
  name: string
  url: string
  headline: string
  pricing: string
  negativeReview: string
}

interface ResearchData {
  competitors: Competitor[]
}

interface Strategy {
  proposedPrice: string
  usp: string
  positioningHeadline: string
  keyDifferentiators: string[]
  targetSegment: string
}

interface LandingPageData {
  heroHeadline: string
  subheading: string
  ctaText: string
  pricingSnippet: string
  features: string[]
}

function IdeaForm({
  idea,
  setIdea,
  onRunResearch,
  isLoading,
  error
}: {
  idea: IdeaInput
  setIdea: (idea: IdeaInput) => void
  onRunResearch: () => void
  isLoading: boolean
  error: string | null
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="productName" className="text-gray-700">Product/Idea Name</Label>
          <Input
            id="productName"
            placeholder="e.g., RareTeaClub"
            value={idea.productName}
            onChange={(e) => setIdea({ ...idea, productName: e.target.value })}
            className="bg-white text-gray-900"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="targetMarket" className="text-gray-700">Target Market</Label>
          <Input
            id="targetMarket"
            placeholder="e.g., Tea enthusiasts, 25-45 years old"
            value={idea.targetMarket}
            onChange={(e) => setIdea({ ...idea, targetMarket: e.target.value })}
            className="bg-white text-gray-900"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description" className="text-gray-700">One-Line Description</Label>
        <Input
          id="description"
          placeholder="Subscription service for rare tea from around the world"
          value={idea.description}
          onChange={(e) => setIdea({ ...idea, description: e.target.value })}
          className="bg-white text-gray-900"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-gray-700">Additional Notes (Optional)</Label>
        <Textarea
          id="notes"
          placeholder="Any specific requirements, features, or competitive advantages..."
          value={idea.notes}
          onChange={(e) => setIdea({ ...idea, notes: e.target.value })}
          className="bg-white text-gray-900 min-h-[80px]"
        />
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
      <Button
        onClick={onRunResearch}
        disabled={!idea.productName || !idea.description || isLoading}
        className="w-full md:w-auto"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Researching...
          </>
        ) : (
          <>
            <Search className="mr-2 h-4 w-4" />
            Run Research
          </>
        )}
      </Button>
    </div>
  )
}

function ResearchResults({ data }: { data: ResearchData }) {
  if (!data.competitors || data.competitors.length === 0) {
    return (
      <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-yellow-800">
        No competitor data available yet.
      </div>
    )
  }

  return (
    <div className="mt-6">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">Competitor Analysis</h4>
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold text-gray-700">Name</TableHead>
              <TableHead className="font-semibold text-gray-700">URL</TableHead>
              <TableHead className="font-semibold text-gray-700">Headline</TableHead>
              <TableHead className="font-semibold text-gray-700">Pricing</TableHead>
              <TableHead className="font-semibold text-gray-700">Top Negative Review</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.competitors.map((competitor, index) => (
              <TableRow key={index} className="hover:bg-gray-50">
                <TableCell className="font-medium text-gray-900">{competitor.name}</TableCell>
                <TableCell>
                  <a
                    href={competitor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    {competitor.url?.replace('https://', '') || 'N/A'}
                  </a>
                </TableCell>
                <TableCell className="text-gray-700 text-sm">{competitor.headline}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {competitor.pricing}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-600 text-sm italic max-w-xs">
                  &ldquo;{competitor.negativeReview}&rdquo;
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function StrategyPanel({
  strategy,
  onRefineStrategy,
  isLoading,
  error
}: {
  strategy: Strategy | null
  onRefineStrategy: () => void
  isLoading: boolean
  error: string | null
}) {
  if (!strategy) {
    return (
      <div className="p-4 text-gray-500 text-center">
        Strategy will appear here after research is complete.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-yellow-500" />
        Strategy Summary
      </h4>
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Proposed Price:</span>
          <Badge className="bg-blue-100 text-blue-800">{strategy.proposedPrice}</Badge>
        </div>
        <div className="py-2 border-b">
          <span className="text-gray-600 block mb-1">USP (Unique Selling Proposition):</span>
          <p className="text-gray-900 font-medium">{strategy.usp}</p>
        </div>
        <div className="py-2 border-b">
          <span className="text-gray-600 block mb-1">Positioning Headline:</span>
          <p className="text-gray-900 font-semibold text-lg">&ldquo;{strategy.positioningHeadline}&rdquo;</p>
        </div>
        <div className="py-2 border-b">
          <span className="text-gray-600 block mb-2">Key Differentiators:</span>
          <ul className="list-disc list-inside space-y-1">
            {strategy.keyDifferentiators?.map((diff, index) => (
              <li key={index} className="text-gray-800">{diff}</li>
            ))}
          </ul>
        </div>
        <div className="py-2">
          <span className="text-gray-600 block mb-1">Target Segment:</span>
          <Badge variant="outline" className="text-gray-800">{strategy.targetSegment}</Badge>
        </div>
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
      <Button
        onClick={onRefineStrategy}
        variant="outline"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Refining...
          </>
        ) : (
          'Refine Strategy'
        )}
      </Button>
    </div>
  )
}

function LandingPreview({ data }: { data: LandingPageData | null }) {
  if (!data) {
    return (
      <div className="border rounded-lg p-6 bg-gray-100 text-gray-500 text-center">
        Landing page preview will appear here.
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      <div className="p-6 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">{data.heroHeadline}</h2>
        <p className="text-gray-600">{data.subheading}</p>
        <Button className="bg-blue-600 hover:bg-blue-700">{data.ctaText}</Button>
        <div className="pt-4">
          <Badge className="bg-green-600 text-white text-lg px-4 py-1">
            {data.pricingSnippet}
          </Badge>
        </div>
        <Separator className="my-4" />
        <div className="text-left">
          <h4 className="font-semibold text-gray-800 mb-2">Features:</h4>
          <ul className="space-y-1">
            {data.features?.map((feature, index) => (
              <li key={index} className="text-gray-700 flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function CodePanel({
  code,
  onGenerateCode,
  isLoading,
  error
}: {
  code: string
  onGenerateCode: () => void
  isLoading: boolean
  error: string | null
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Code className="h-5 w-5 text-purple-500" />
          Generated Code
        </h4>
        <div className="flex gap-2">
          <Button
            onClick={onGenerateCode}
            size="sm"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Code'
            )}
          </Button>
          <Button
            onClick={handleCopy}
            size="sm"
            variant="outline"
            disabled={!code}
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Copy Code
              </>
            )}
          </Button>
        </div>
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
      <ScrollArea className="h-[300px] border rounded-lg">
        <pre className="p-4 text-sm font-mono bg-gray-900 text-gray-100 min-h-full">
          <code>{code || '// Click "Generate Code" to create landing page code...'}</code>
        </pre>
      </ScrollArea>
    </div>
  )
}

function StepIndicator({ step, currentStep }: { step: number; currentStep: number }) {
  const isActive = step <= currentStep
  const isCurrent = step === currentStep

  return (
    <div className={`flex items-center ${step < 3 ? 'flex-1' : ''}`}>
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
          isActive
            ? isCurrent
              ? 'bg-blue-600 text-white ring-4 ring-blue-100'
              : 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-500'
        }`}
      >
        {step}
      </div>
      {step < 3 && (
        <div className="flex-1 mx-2">
          <div
            className={`h-1 rounded ${
              step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          />
        </div>
      )}
    </div>
  )
}

export default function HomePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isResearching, setIsResearching] = useState(false)
  const [isRefining, setIsRefining] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  const [researchError, setResearchError] = useState<string | null>(null)
  const [strategyError, setStrategyError] = useState<string | null>(null)
  const [builderError, setBuilderError] = useState<string | null>(null)

  const [idea, setIdea] = useState<IdeaInput>({
    productName: '',
    description: '',
    targetMarket: '',
    notes: ''
  })

  const [researchData, setResearchData] = useState<ResearchData | null>(null)
  const [strategy, setStrategy] = useState<Strategy | null>(null)
  const [landingPage, setLandingPage] = useState<LandingPageData | null>(null)
  const [generatedCode, setGeneratedCode] = useState('')

  async function handleRunResearch() {
    setIsResearching(true)
    setResearchError(null)

    try {
      const researchInput = {
        productName: idea.productName,
        description: idea.description,
        targetMarket: idea.targetMarket,
        notes: idea.notes
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'researcher',
          message: JSON.stringify(researchInput)
        })
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Research failed')
      }

      const competitors = data.response?.competitors || []
      setResearchData({ competitors })
      setCurrentStep(2)

      await handleGenerateStrategy(researchInput, { competitors })
    } catch (err) {
      console.error('Research error:', err)
      setResearchError(err instanceof Error ? err.message : 'Failed to run research')
    } finally {
      setIsResearching(false)
    }
  }

  async function handleGenerateStrategy(productIdea: IdeaInput, competitorData: ResearchData) {
    setIsRefining(true)
    setStrategyError(null)

    try {
      const strategyInput = {
        productIdea: {
          productName: productIdea.productName,
          description: productIdea.description,
          targetMarket: productIdea.targetMarket,
          notes: productIdea.notes
        },
        competitorData: competitorData
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'strategist',
          message: JSON.stringify(strategyInput)
        })
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Strategy generation failed')
      }

      const strategyData: Strategy = {
        proposedPrice: data.response?.proposedPrice || '$29.99/month',
        usp: data.response?.usp || 'Unique value proposition',
        positioningHeadline: data.response?.positioningHeadline || 'Your Product Headline',
        keyDifferentiators: data.response?.keyDifferentiators || [],
        targetSegment: data.response?.targetSegment || 'Target customers'
      }

      setStrategy(strategyData)

      setLandingPage({
        heroHeadline: strategyData.positioningHeadline,
        subheading: strategyData.usp,
        ctaText: 'Get Started Now',
        pricingSnippet: strategyData.proposedPrice,
        features: strategyData.keyDifferentiators
      })
    } catch (err) {
      console.error('Strategy error:', err)
      setStrategyError(err instanceof Error ? err.message : 'Failed to generate strategy')
    } finally {
      setIsRefining(false)
    }
  }

  async function handleRefineStrategy() {
    if (!researchData) return
    await handleGenerateStrategy(idea, researchData)
  }

  async function handleGenerateCode() {
    if (!strategy) return

    setIsGenerating(true)
    setBuilderError(null)
    setCurrentStep(3)

    try {
      const builderInput = {
        strategy: {
          proposedPrice: strategy.proposedPrice,
          usp: strategy.usp,
          positioningHeadline: strategy.positioningHeadline,
          keyDifferentiators: strategy.keyDifferentiators,
          targetSegment: strategy.targetSegment
        },
        productInfo: {
          productName: idea.productName,
          description: idea.description
        }
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'builder',
          message: JSON.stringify(builderInput)
        })
      })

      const data = await response.json()
      console.log('Builder response:', data)

      if (!data.success) {
        throw new Error(data.error || 'Code generation failed')
      }

      let code = ''
      
      if (typeof data.response === 'object' && data.response?.code) {
        code = data.response.code
      } else if (typeof data.response === 'string') {
        let cleaned = data.response
          .replace(/```json\s*/gi, '')
          .replace(/```\s*/g, '')
          .trim()
        
        try {
          const parsed = JSON.parse(cleaned)
          if (parsed.code) {
            code = parsed.code
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '\r')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
          }
        } catch {
          const codeMatch = cleaned.match(/"code"\s*:\s*"([\s\S]*?)(?:"\s*[,}]|"$)/)
          if (codeMatch) {
            code = codeMatch[1]
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '\r')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
          }
        }
      }
      
      if (code) {
        setGeneratedCode(code)
      } else {
        console.warn('No code found in builder response')
        setBuilderError('Builder returned response but no code was extracted')
      }

      const responseObj = typeof data.response === 'object' ? data.response : null
      if (responseObj?.preview) {
        setLandingPage({
          heroHeadline: responseObj.preview.heroHeadline || strategy.positioningHeadline,
          subheading: responseObj.preview.subheading || strategy.usp,
          ctaText: responseObj.preview.ctaText || 'Get Started',
          pricingSnippet: responseObj.preview.pricingSnippet || strategy.proposedPrice,
          features: responseObj.preview.features || strategy.keyDifferentiators
        })
      }
    } catch (err) {
      console.error('Builder error:', err)
      setBuilderError(err instanceof Error ? err.message : 'Failed to generate code')
    } finally {
      setIsGenerating(false)
    }
  }

  const isStep2Enabled = researchData !== null

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Company-in-a-Box
          </h1>
          <p className="text-gray-600 mt-1">
            Idea → Research → Strategy → Landing Page
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center max-w-2xl mx-auto">
          <StepIndicator step={1} currentStep={currentStep} />
          <StepIndicator step={2} currentStep={currentStep} />
          <StepIndicator step={3} currentStep={currentStep} />
        </div>
        <div className="flex justify-between max-w-2xl mx-auto mt-2 text-sm text-gray-600">
          <span>Research</span>
          <span>Strategy</span>
          <span>Build</span>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <Card className="bg-white">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Search className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-xl text-gray-900">Step 1: Idea & Research</CardTitle>
                <CardDescription className="text-gray-600">
                  Define your product and let the Researcher Agent analyze the market
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <IdeaForm
              idea={idea}
              setIdea={setIdea}
              onRunResearch={handleRunResearch}
              isLoading={isResearching}
              error={researchError}
            />
            {researchData && <ResearchResults data={researchData} />}
          </CardContent>
        </Card>

        <Card className={`bg-white transition-all ${!isStep2Enabled ? 'opacity-50 pointer-events-none' : ''}`}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <Lightbulb className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-xl text-gray-900">Step 2 & 3: Strategy & Landing Page</CardTitle>
                <CardDescription className="text-gray-600">
                  {isStep2Enabled
                    ? 'Review and refine your strategy, then generate your landing page'
                    : 'Complete research to unlock this step'
                  }
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="border rounded-lg p-4 bg-gray-50">
                <StrategyPanel
                  strategy={strategy}
                  onRefineStrategy={handleRefineStrategy}
                  isLoading={isRefining}
                  error={strategyError}
                />
              </div>

              <div className="border rounded-lg p-4 bg-gray-50 space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Generated Landing Page</h4>
                <LandingPreview data={landingPage} />
                <Separator />
                <CodePanel
                  code={generatedCode}
                  onGenerateCode={handleGenerateCode}
                  isLoading={isGenerating}
                  error={builderError}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          Powered by Lyzr AI Agents • Company-in-a-Box
        </div>
      </footer>
    </div>
  )
}
