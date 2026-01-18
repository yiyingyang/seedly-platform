import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Users, Zap, Target, Globe, BarChart3, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function NSLCompany() {
  const [activeTab, setActiveTab] = useState<"overview" | "company" | "ecosystem">("overview");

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
              <span className="text-accent-foreground font-bold text-sm">N</span>
            </div>
            <span className="font-bold">NSL</span>
          </div>
          <div className="w-20" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="gradient-hero py-20 md:py-32">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-sm text-accent">
              Seedly is Powered by NSL
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              National Startup League
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              The League of Unicorns. Building the ecosystem infrastructure for the next
              generation of venture capital and startup success.
            </p>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="border-b border-border sticky top-16 z-40 bg-background/95 backdrop-blur">
        <div className="container flex gap-8">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-4 font-medium border-b-2 transition ${
              activeTab === "overview"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("company")}
            className={`px-4 py-4 font-medium border-b-2 transition ${
              activeTab === "company"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Company Details
          </button>
          <button
            onClick={() => setActiveTab("ecosystem")}
            className={`px-4 py-4 font-medium border-b-2 transition ${
              activeTab === "ecosystem"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Ecosystem
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <>
          {/* Mission & Vision */}
          <section className="py-20 md:py-32 border-t border-border">
            <div className="container">
              <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To democratize access to venture capital and create a thriving ecosystem where
                    founders, investors, and ecosystem leaders can collaborate, invest, and grow
                    together. We're building the infrastructure that connects talent, capital, and
                    opportunity at scale.
                  </p>
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    A world where anyone can invest in the next generation of unicorns. Where
                    venture capital is no longer gatekept by institutions, but accessible to
                    everyone. Where founders have the support and capital they need to build
                    transformative companies.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Five-Card System */}
          <section className="py-20 md:py-32 bg-card/30">
            <div className="container">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">The Five-Card Operating System</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Our proprietary ecosystem infrastructure that powers every layer of venture capital
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  {
                    name: "Founders' UP Card",
                    description: "Distribution & Crowdfunding",
                    details:
                      "Give talent a badge that moves money. Founders get access to the platform, events, and crowdfunding rails.",
                    icon: Zap,
                  },
                  {
                    name: "EcoCapital Card",
                    description: "Events & Residuals",
                    details:
                      "Make every intro compounding. University ecosystems, accelerators, and nonprofits drive deal flow and earn residuals.",
                    icon: Target,
                  },
                  {
                    name: "NSL Card",
                    description: "The Arena",
                    details:
                      "ESPN-for-startups. Public performance telemetry, rights packages, and sponsorships for portfolio companies.",
                    icon: Globe,
                  },
                  {
                    name: "UP Capital Card",
                    description: "Co-Invest & Signal",
                    details:
                      "The FO co-invest lane. Clean exposure to deals without governance friction. Pro-rata rights and follow-ons.",
                    icon: Users,
                  },
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <Card key={idx} className="p-6 border-border/50">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-accent" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg mb-1">{card.name}</h3>
                          <p className="text-sm text-accent mb-3">{card.description}</p>
                          <p className="text-sm text-muted-foreground">{card.details}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}

                {/* UP The Trust Card - Full Width */}
                <Card className="p-6 border-border/50 md:col-span-2">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">UP The Trust Card</h3>
                      <p className="text-sm text-accent mb-3">Governors / FO Platform</p>
                      <p className="text-sm text-muted-foreground">
                        The sovereign layer for families and elite operators. Governance rights,
                        patron tiers, and access to the legendary annual event. Own a piece of the
                        league itself.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>

          {/* Leadership Team */}
          <section className="py-20 md:py-32">
            <div className="container">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Executive Leadership</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Built by operators and strategists who've shipped at the highest levels of finance,
                  media, and technology
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {[
                  {
                    name: "Harry Chu",
                    role: "Co-Founder, CEO",
                    background:
                      "Ecosystem operator; built venture ops onboarding 100+ founders across university/partner channels; prior exits in creator & commerce.",
                  },
                  {
                    name: "Edmund Jones",
                    role: "Co-Founder, CBO",
                    background:
                      "Developed NSL operating model; scaled venture accelerated leadership for 100+ early-stage founders; prior portfolio valuations >$1B.",
                  },
                  {
                    name: "Anthony More",
                    role: "Chief Strategy Officer",
                    background:
                      "#2 global cybersecurity IP; 12+ patents; $10M+ ARR from licensing; platforms handling 20%+ of U.S. options volume (zero breaches).",
                  },
                  {
                    name: "Chris Barber",
                    role: "Chief Investment Officer",
                    background:
                      "Former $5B+ risk manager & IPO readiness; venture builder; led 64+ patents to commercialization; closes complex deals.",
                  },
                  {
                    name: "Lexi Guo",
                    role: "Chief Financial Officer",
                    background:
                      "IPO readiness & valuation; UBS hedge-fund strategist; led capital-markets ops; handles 20%+ of U.S. options volume.",
                  },
                  {
                    name: "Nak Yong Choi",
                    role: "Chief Compliance Officer",
                    background:
                      "Content/IP system architect; 64+ patents; shipped franchises across APAC & U.S.; cultural relevance builder.",
                  },
                ].map((exec, idx) => (
                  <Card key={idx} className="p-6 border-border/50">
                    <h3 className="font-bold text-lg mb-1">{exec.name}</h3>
                    <p className="text-sm text-accent mb-3">{exec.role}</p>
                    <p className="text-sm text-muted-foreground">{exec.background}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* AI & Technology */}
          <section className="py-20 md:py-32 bg-card/30">
            <div className="container">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">AI & Technology</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Built by architects, operators, and inventors who've shipped AI at global scale
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {[
                  {
                    name: "Luis Chinchilla-Garcia",
                    role: "CTO, NSL AI",
                    background:
                      "Shipped production GenAI/RecSys at scale (Meta, NBCU, Red Bull); built video LLMs; owns roadmap, evals, reliability.",
                  },
                  {
                    name: "David Hoppmann",
                    role: "NSL AI Executive",
                    background:
                      "AI architect and inventor; ex-IBM Watson; patents in corpus refinement; drives commercialization and partnerships.",
                  },
                  {
                    name: "John Vaughan",
                    role: "NSL AI Architecture",
                    background:
                      "Reference architecture design; data pipelines & MLOps; privacy/security/compliance; performance engineering.",
                  },
                ].map((exec, idx) => (
                  <Card key={idx} className="p-6 border-border/50">
                    <h3 className="font-bold text-lg mb-1">{exec.name}</h3>
                    <p className="text-sm text-accent mb-3">{exec.role}</p>
                    <p className="text-sm text-muted-foreground">{exec.background}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Key Metrics */}
          <section className="py-20 md:py-32">
            <div className="container">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">By the Numbers</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                {[
                  { number: "$50M+", label: "Capital Raised for Ventures" },
                  { number: "$10M+", label: "ARR from IP Licensing" },
                  { number: "70-80", label: "Active IP Assets" },
                  { number: "$5B+", label: "Daily Market Risk Managed" },
                  { number: "20M+", label: "Reachable Audience" },
                  { number: "200+", label: "Portfolio Companies" },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <p className="text-4xl font-bold text-gradient mb-2">{stat.number}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Investment Opportunity */}
          <section className="py-20 md:py-32 bg-card/30">
            <div className="container max-w-2xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Join the NSL Ecosystem
              </h2>
              <p className="text-lg text-muted-foreground">
                NSL is raising capital to scale the league infrastructure and expand the Seedly
                platform to 500+ universities and 20M+ reachable users globally.
              </p>

              <div className="bg-accent/5 p-8 rounded-lg border border-accent/20 text-left space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Raise Size</p>
                  <p className="text-2xl font-bold">$20M</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Valuation</p>
                  <p className="text-2xl font-bold">$100M Post-Money</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Use of Proceeds</p>
                  <p className="text-sm">50% League Build | 50% PortCo Equity</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
                <Button size="lg">
                  Join the Ecosystem
                </Button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Company Details Tab */}
      {activeTab === "company" && (
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Company Overview</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                NSL operates as a unified ecosystem with multiple revenue streams and strategic initiatives
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
              <Card className="p-8 border-border/50">
                <div className="flex items-start gap-4 mb-4">
                  <BarChart3 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Revenue Streams</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• SPVs & platform fee (2.5%)</li>
                      <li>• Data & API subscriptions</li>
                      <li>• Premium membership tiers</li>
                      <li>• Sponsorships & media rights</li>
                      <li>• NIL/endorsements & marketplace</li>
                      <li>• Concierge & exclusive events</li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Card className="p-8 border-border/50">
                <div className="flex items-start gap-4 mb-4">
                  <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Growth Trajectory</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Q4 2025: Founders UP to 10k users</li>
                      <li>• Q1 2026: CF rails live, arena production</li>
                      <li>• Q2 2026: 30+ partner events, residuals</li>
                      <li>• Summer 2026: National Draft Night</li>
                      <li>• 2027: Scale to co-invest #10-#12</li>
                      <li>• YE 2026: ~$530M ARR capacity</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            <div className="bg-accent/5 p-8 rounded-lg border border-accent/20 max-w-2xl mx-auto">
              <h3 className="font-bold text-lg mb-4">Competitive Edge</h3>
              <p className="text-muted-foreground mb-4">
                Only NSL combines: campus intake + public telemetry + cinematic diligence + governed allocation lanes + global AI edge + programmatic follow-ons.
              </p>
              <p className="text-muted-foreground">
                Accelerators build cohorts. Funds write checks. NSL runs the league.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Ecosystem Tab */}
      {activeTab === "ecosystem" && (
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ecosystem Infrastructure</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The five-card system powering the NSL ecosystem
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
              <Card className="p-6 border-border/50">
                <h3 className="font-bold text-lg mb-3">Distribution & Crowdfunding</h3>
                <p className="text-sm text-muted-foreground mb-4">Founders UP Card: Give talent a badge that moves money</p>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>• Founder identity + platform access</li>
                  <li>• Reg CF/506(c) rails</li>
                  <li>• Telemetry-underwritten loans</li>
                  <li>• $225M GMV, $11.25M revenue</li>
                </ul>
              </Card>

              <Card className="p-6 border-border/50">
                <h3 className="font-bold text-lg mb-3">Events & Residuals</h3>
                <p className="text-sm text-muted-foreground mb-4">EcoCapital Card: Make every intro compounding</p>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>• University ecosystem partnerships</li>
                  <li>• 30+ partner events planned</li>
                  <li>• 40% residual share over 36 months</li>
                  <li>• 1% earth carve-out</li>
                </ul>
              </Card>

              <Card className="p-6 border-border/50">
                <h3 className="font-bold text-lg mb-3">The Arena</h3>
                <p className="text-sm text-muted-foreground mb-4">NSL Card: ESPN-for-startups</p>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>• Public performance telemetry</li>
                  <li>• 12 teams, $3.6M sponsorships</li>
                  <li>• $2M rights pool</li>
                  <li>• 28% blended take</li>
                </ul>
              </Card>

              <Card className="p-6 border-border/50">
                <h3 className="font-bold text-lg mb-3">Co-Invest & Signal</h3>
                <p className="text-sm text-muted-foreground mb-4">UP Capital Card: Clean exposure without friction</p>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  <li>• Deal rooms & diligence partners</li>
                  <li>• 2.5% platform equity carry</li>
                  <li>• Pro-rata rights honored</li>
                  <li>• Clean cap tables</li>
                </ul>
              </Card>
            </div>

            <div className="bg-accent/5 p-8 rounded-lg border border-accent/20 max-w-2xl mx-auto text-center">
              <h3 className="font-bold text-lg mb-3">UP The Trust Card</h3>
              <p className="text-muted-foreground">
                The sovereign layer for families and elite operators. Governance rights, patron tiers, and access to the legendary annual event. Own a piece of the league itself.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/50">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">NSL</h3>
              <p className="text-sm text-muted-foreground">
                Building the infrastructure for the next generation of venture capital
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent">About</a></li>
                <li><a href="#" className="hover:text-accent">Careers</a></li>
                <li><a href="#" className="hover:text-accent">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent">Privacy</a></li>
                <li><a href="#" className="hover:text-accent">Terms</a></li>
                <li><a href="#" className="hover:text-accent">Disclaimer</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8 text-center text-xs text-muted-foreground">
            <p>© 2025 National Startup League (NSL). All rights reserved.</p>
            <p className="mt-2">
              Seedly is powered by NSL and operates under applicable securities regulations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

