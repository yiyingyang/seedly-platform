import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Users, Target, TrendingUp, Calendar, MapPin } from "lucide-react";
import { Link, useRoute } from "wouter";

const STARTUP_DATA: Record<string, any> = {
  "neurosync-ai": {
    id: 1,
    name: "NeuroSync AI",
    stage: "Seed",
    industry: "HealthTech",
    description: "AI-powered neural interface technology for healthcare diagnostics and treatment",
    longDescription:
      "NeuroSync AI is building the next generation of neural interface technology that leverages artificial intelligence to improve healthcare outcomes. Our proprietary algorithms can analyze neural patterns with unprecedented accuracy, enabling early detection of neurological conditions and personalized treatment plans.",
    targetRaise: 2500000,
    currentRaise: 1200000,
    minInvestment: 1000,
    roiProjection: "5-10x",
    founded: 2023,
    teamSize: 12,
    logoUrl: "https://via.placeholder.com/100?text=NeuroSync",
    heroImageUrl: "https://via.placeholder.com/800x400?text=NeuroSync+AI",
    team: [
      {
        name: "Dr. Sarah Chen",
        role: "CEO & Co-Founder",
        background: "PhD in Neuroscience, MIT; 8 years at leading biotech firms",
      },
      {
        name: "James Rodriguez",
        role: "CTO & Co-Founder",
        background: "MS in Computer Science, Stanford; AI researcher at DeepMind",
      },
      {
        name: "Emily Watson",
        role: "Chief Medical Officer",
        background: "MD, Harvard Medical School; 10 years in clinical neurology",
      },
    ],
    highlights: [
      "Proprietary AI algorithm with 95% accuracy rate",
      "FDA pre-submission meeting completed",
      "Partnerships with 3 major hospital networks",
      "Patent pending on core technology",
    ],
    fundingUse: [
      { item: "R&D and Clinical Trials", percentage: 40 },
      { item: "Team Expansion", percentage: 30 },
      { item: "Regulatory and Compliance", percentage: 20 },
      { item: "Operations and Marketing", percentage: 10 },
    ],
  },
  "cleanwave-energy": {
    id: 2,
    name: "CleanWave Energy",
    stage: "Series A",
    industry: "CleanTech",
    description: "Sustainable energy solutions for commercial buildings",
    longDescription:
      "CleanWave Energy develops innovative solar and energy storage solutions specifically designed for commercial real estate. Our integrated platform reduces energy costs by 40-60% while helping buildings achieve carbon neutrality.",
    targetRaise: 5000000,
    currentRaise: 3200000,
    minInvestment: 2000,
    roiProjection: "3-8x",
    founded: 2021,
    teamSize: 25,
    logoUrl: "https://via.placeholder.com/100?text=CleanWave",
    heroImageUrl: "https://via.placeholder.com/800x400?text=CleanWave+Energy",
    team: [
      {
        name: "Michael Torres",
        role: "CEO",
        background: "MBA from Stanford GSB; 12 years in renewable energy",
      },
      {
        name: "Lisa Park",
        role: "VP Engineering",
        background: "MS in Electrical Engineering; formerly at Tesla Energy",
      },
    ],
    highlights: [
      "Deployed in 150+ commercial properties",
      "$45M in annual energy savings for clients",
      "Series A led by Tier 1 VCs",
      "Expansion to 5 new markets planned",
    ],
    fundingUse: [
      { item: "Product Development", percentage: 35 },
      { item: "Sales and Marketing", percentage: 35 },
      { item: "Team Expansion", percentage: 20 },
      { item: "Infrastructure", percentage: 10 },
    ],
  },
  "helio-robotics": {
    id: 3,
    name: "Helio Robotics",
    stage: "Seed",
    industry: "Robotics",
    description: "Autonomous robotics for industrial automation",
    longDescription:
      "Helio Robotics is revolutionizing industrial automation with AI-powered robotic systems that can adapt to complex, unstructured environments. Our robots increase productivity by 3x while reducing labor costs significantly.",
    targetRaise: 1800000,
    currentRaise: 900000,
    minInvestment: 1000,
    roiProjection: "7-15x",
    founded: 2022,
    teamSize: 18,
    logoUrl: "https://via.placeholder.com/100?text=Helio",
    heroImageUrl: "https://via.placeholder.com/800x400?text=Helio+Robotics",
    team: [
      {
        name: "Alex Kumar",
        role: "CEO & Co-Founder",
        background: "PhD in Robotics, Carnegie Mellon; ex-Boston Dynamics",
      },
      {
        name: "Nina Patel",
        role: "COO & Co-Founder",
        background: "MBA from Harvard; 8 years in manufacturing",
      },
    ],
    highlights: [
      "Pilot deployments with 2 Fortune 500 companies",
      "Proprietary AI vision system",
      "Pre-orders worth $2M+",
      "Strong IP portfolio with 5 patents filed",
    ],
    fundingUse: [
      { item: "Manufacturing and Hardware", percentage: 45 },
      { item: "Software Development", percentage: 30 },
      { item: "Sales and Customer Success", percentage: 15 },
      { item: "Operations", percentage: 10 },
    ],
  },
};

export default function StartupDetail() {
  const [, params] = useRoute("/startup/:slug");
  const [showInvestmentModal, setShowInvestmentModal] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState(1000);

  const slug = params?.slug || "";
  const startup = STARTUP_DATA[slug];

  if (!startup) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const progressPercentage = (startup.currentRaise / startup.targetRaise) * 100;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border/50 glass-effect sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-sm">S</span>
            </div>
            <span className="font-bold">Seedly</span>
          </div>
          <div className="w-20" />
        </div>
      </nav>

      {/* Hero Image */}
      <div className="w-full h-96 bg-card/50 border-b border-border overflow-hidden">
        <img
          src={startup.heroImageUrl}
          alt={startup.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Company Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{startup.name}</h1>
                  <p className="text-lg text-muted-foreground">{startup.industry}</p>
                </div>
                <span className="px-4 py-2 rounded-lg bg-accent/10 text-accent font-medium">
                  {startup.stage}
                </span>
              </div>
              <p className="text-lg text-muted-foreground">{startup.description}</p>
            </div>

            {/* Long Description */}
            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {startup.longDescription}
              </p>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Key Highlights</h2>
              <ul className="space-y-3">
                {startup.highlights.map((highlight: string, idx: number) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-accent flex-shrink-0">✓</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Team */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Leadership Team</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {startup.team.map((member: any, idx: number) => (
                  <Card key={idx} className="p-6 border-border/50">
                    <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                    <p className="text-sm text-accent mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.background}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Founder Pitch */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Founder Pitch</h2>
              <div className="bg-card/50 rounded-lg border border-border/50 overflow-hidden aspect-video flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                    <span className="text-2xl">▶</span>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-2">Watch the founder pitch</p>
                    <p className="text-sm text-muted-foreground">Video placeholder - Founder presentation coming soon</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Use of Funds */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Use of Funds</h2>
              <div className="space-y-4">
                {startup.fundingUse.map((fund: any, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{fund.item}</span>
                      <span className="text-sm text-accent">{fund.percentage}%</span>
                    </div>
                    <div className="w-full bg-card rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-accent h-full transition-all"
                        style={{ width: `${fund.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Investment Card */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-border/50 sticky top-24 space-y-6">
              {/* Investment Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Funding Progress</span>
                  <span className="text-sm text-accent">
                    {Math.round(progressPercentage)}%
                  </span>
                </div>
                <div className="w-full bg-card rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-accent h-full transition-all"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <div className="flex justify-between mt-3 text-xs text-muted-foreground">
                  <span>${(startup.currentRaise / 1000000).toFixed(1)}M raised</span>
                  <span>${(startup.targetRaise / 1000000).toFixed(1)}M target</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="space-y-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Min Investment</p>
                    <p className="font-bold">${startup.minInvestment.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">ROI Projection</p>
                    <p className="font-bold">{startup.roiProjection}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Team Size</p>
                    <p className="font-bold">{startup.teamSize} people</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Founded</p>
                    <p className="font-bold">{startup.founded}</p>
                  </div>
                </div>
              </div>

              {/* Investment Form */}
              <div className="space-y-4 pt-4 border-t border-border/50">
                <div>
                  <label className="text-sm font-medium block mb-2">
                    Investment Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      $
                    </span>
                    <input
                      type="number"
                      value={investmentAmount}
                      onChange={(e) =>
                        setInvestmentAmount(Math.max(startup.minInvestment, Number(e.target.value)))
                      }
                      className="w-full pl-8 pr-4 py-2 bg-input rounded-lg border border-border/50 text-foreground"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Minimum: ${startup.minInvestment.toLocaleString()}
                  </p>
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setShowInvestmentModal(true)}
                >
                  Invest Now
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  You'll join an SPV with other investors
                </p>
              </div>

              {/* SPV Info */}
              <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
                <p className="text-xs font-medium text-accent mb-2">Special Purpose Vehicle</p>
                <p className="text-xs text-muted-foreground">
                  Your investment will be held in a dedicated SPV that owns equity in {startup.name}.
                  You'll receive quarterly updates and reports.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Related Startups */}
      <section className="border-t border-border py-16 bg-card/30">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8">Similar Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(STARTUP_DATA)
              .filter(([key]) => key !== slug)
              .slice(0, 3)
              .map(([key, data]) => (
                <Link key={key} href={`/startup/${key}`}>
                  <Card className="p-6 border-border/50 hover:border-accent/50 transition cursor-pointer">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold">{data.name}</h3>
                        <p className="text-sm text-muted-foreground">{data.industry}</p>
                      </div>
                      <span className="px-2 py-1 rounded text-xs bg-accent/10 text-accent">
                        {data.stage}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{data.description}</p>
                    <div className="flex justify-between text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Target</p>
                        <p className="font-bold">
                          ${(data.targetRaise / 1000000).toFixed(1)}M
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">ROI</p>
                        <p className="font-bold text-accent">{data.roiProjection}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/50">
        <div className="container text-center text-sm text-muted-foreground">
          <p className="mb-4">
            <strong>Disclaimer:</strong> All investments involve risk. Seedly is not a registered
            broker-dealer. Securities are offered via licensed partners under applicable
            exemptions.
          </p>
          <p>© 2025 Seedly. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

