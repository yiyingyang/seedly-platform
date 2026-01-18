import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, TrendingUp, Shield, Users, CheckCircle2, X, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";

function CountdownTimer({ endDate }: { endDate: Date }) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const end = endDate.getTime();
      const distance = end - now;

      if (distance < 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / 1000 / 60) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  if (!timeLeft) {
    return <p className="text-xs text-red-500 font-bold">Opportunity Closed</p>;
  }

  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/15 border border-accent/40 w-fit">
      <Clock className="w-5 h-5 text-accent" />
      <p className="text-sm font-bold text-accent">
        {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
      </p>
    </div>
  );
}

const FEATURED_COMPANIES = [
  "OpenAI",
  "Claude",
  "Uber",
  "Lyft",
  "Stripe",
  "Figma",
];

export default function Home() {
  const [currentCompanyIndex, setCurrentCompanyIndex] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<"email" | "kyc" | "agreement" | "complete">("email");
  const [email, setEmail] = useState("");
  const { data: featuredStartups } = trpc.startups.featured.useQuery();
  const waitlistMutation = trpc.waitlist.join.useMutation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCompanyIndex((prev) => (prev + 1) % FEATURED_COMPANIES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 glass-effect">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-lg">Seedly</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm hover:text-accent transition">
              How It Works
            </a>
            <a href="#why-seedly" className="text-sm hover:text-accent transition">
              Why Seedly
            </a>
            <a href="#startups" className="text-sm hover:text-accent transition">
              Projects
            </a>
            <Link href="/predictions" className="text-sm hover:text-accent transition">
              Predictions
            </Link>
            <a href="#about" className="text-sm hover:text-accent transition">
              About
            </a>
          </div>
          <Button size="sm" variant="default">
            Join Waitlist
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="gradient-hero py-20 md:py-32 relative">
        <div className="container max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center space-y-6 md:space-y-8">
            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-sm text-accent">
              Democratizing Venture Capital
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Invest in the next{" "}
              <span className="text-neon-orange font-black text-5xl md:text-7xl">
                {FEATURED_COMPANIES[currentCompanyIndex]}
              </span>
              <br />
              <span className="text-2xl md:text-4xl text-muted-foreground">from just $1,000</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Seedly empowers everyone to be a venture capitalist. Discover curated
              early-stage startups and invest in the future you believe in.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2" onClick={() => setShowOnboarding(true)}>
                Join the Waitlist
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Link href="#startups">
                <Button size="lg" variant="outline">
                  View Projects
                </Button>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-8 text-sm">
              <Link href="/onboarding">
                <Button variant="ghost" className="text-accent hover:text-accent">
                  Start Onboarding
                </Button>
              </Link>
              <Link href="/about/nsl">
                <Button variant="ghost" className="text-accent hover:text-accent">
                  Learn About NSL
                </Button>
              </Link>
            </div>

            <div className="pt-4 text-sm text-muted-foreground">
              <p>Join 12,000+ early investors building the future</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 md:py-32 border-t border-border animate-fadeInUp">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to start your venture investing journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: "Discover",
                description: "Browse vetted startup projects curated by our expert team",
                icon: TrendingUp,
              },
              {
                step: 2,
                title: "Invest",
                description: "Join an SPV with as little as $1,000 and own a piece of innovation",
                icon: Shield,
              },
              {
                step: 3,
                title: "Grow",
                description: "Track your portfolio and returns as companies succeed",
                icon: Users,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step} className="p-8 border-border/50">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">
                    Step {item.step}: {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Seedly */}
      <section id="why-seedly" className="py-20 md:py-32 border-t border-border bg-card/30 animate-fadeInUp">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Seedly</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Institutional-grade deals, retail-sized tickets
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              {
                title: "Institutional-Grade Deals",
                description:
                  "Access the same quality of startups that VCs and institutional investors pursue",
              },
              {
                title: "Fully Compliant",
                description:
                  "Fully compliant under Reg CF / Reg A+, backed by transparent data and expert curation",
              },
              {
                title: "Transparent Data",
                description:
                  "Real-time portfolio tracking, performance metrics, and detailed company information",
              },
              {
                title: "Expert Curation",
                description:
                  "Every startup is vetted by our team of experienced venture investors and operators",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Startups */}
      <section id="startups" className="py-20 md:py-32 border-t border-border animate-fadeInUp">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore curated early-stage startups ready for your investment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "NeuroSync AI",
                stage: "Seed",
                raise: "$2.5M",
                roi: "5-10x",
                description: "AI-powered neural interface technology for healthcare",
                industry: "HealthTech",
                deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
              },
              {
                name: "CleanWave Energy",
                stage: "Series A",
                raise: "$5M",
                roi: "3-8x",
                description: "Sustainable energy solutions for commercial buildings",
                industry: "CleanTech",
                deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
              },
              {
                name: "Helio Robotics",
                stage: "Seed",
                raise: "$1.8M",
                roi: "7-15x",
                description: "Autonomous robotics for industrial automation",
                industry: "Robotics",
                deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
              },
            ].map((startup, idx) => (
              <Link key={idx} href={`/startup/${startup.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <Card className="p-6 border-border/50 card-hover h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{startup.name}</h3>
                      <p className="text-sm text-muted-foreground">{startup.industry}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                      {startup.stage}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{startup.description}</p>
                  <div className="mb-4 pb-4 border-b border-border/50">
                    <CountdownTimer endDate={startup.deadline} />
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-border/50">
                    <div>
                      <p className="text-xs text-muted-foreground">Target Raise</p>
                      <p className="font-bold">{startup.raise}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">ROI Projection</p>
                      <p className="font-bold text-accent">{startup.roi}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="gap-2">
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 md:py-32 border-t border-border bg-card/30 animate-fadeInUp">
        <div className="container">
          <div className="text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              Building the World's Largest Collective VC
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powered by people who believe in innovation and want to own a piece of the future
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                { number: "12,000+", label: "Early Investors" },
                { number: "$500M+", label: "Deployed Capital" },
                { number: "200+", label: "Portfolio Companies" },
              ].map((stat, idx) => (
                <div key={idx}>
                  <p className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                    {stat.number}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 border-t border-border animate-fadeInUp">
        <div className="container max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            Your VC Journey Starts Here
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of investors discovering and backing the next generation of
            unicorns. Start with just $1,000.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2">
              Join the Waitlist
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Onboarding Modal */}
      {showOnboarding && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-border/50 relative">
            <button
              onClick={() => {
                setShowOnboarding(false);
                setOnboardingStep("email");
                setEmail("");
              }}
              className="absolute top-4 right-4 p-2 hover:bg-card rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              {onboardingStep === "email" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Join the Waitlist</h2>
                    <p className="text-muted-foreground text-sm">
                      Be among the first to access curated venture opportunities
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <Button
                    size="lg"
                    className="w-full gap-2"
                    onClick={async () => {
                      if (email) {
                        try {
                          await waitlistMutation.mutateAsync({
                            email,
                            firstName: "",
                            lastName: "",
                          });
                          setOnboardingStep("kyc");
                        } catch (error) {
                          console.error("Failed to join waitlist:", error);
                        }
                      }
                    }}
                    disabled={!email || waitlistMutation.isPending}
                  >
                    {waitlistMutation.isPending ? "Joining..." : "Continue"}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {onboardingStep === "kyc" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Verify Your Identity</h2>
                    <p className="text-muted-foreground text-sm">
                      Quick verification to comply with securities regulations
                    </p>
                  </div>
                  <div className="bg-accent/5 p-4 rounded-lg border border-accent/20 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Date of birth verification</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Address confirmation</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Identity document upload</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setOnboardingStep("email")}
                    >
                      Back
                    </Button>
                    <Button
                      className="flex-1 gap-2"
                      onClick={() => setOnboardingStep("agreement")}
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {onboardingStep === "agreement" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Investment Agreement</h2>
                    <p className="text-muted-foreground text-sm">
                      Review and accept the terms
                    </p>
                  </div>
                  <div className="bg-card/50 p-4 rounded-lg border border-border/50 max-h-40 overflow-y-auto text-xs text-muted-foreground space-y-2">
                    <p>
                      <strong>Risk Disclosure:</strong> All investments involve substantial risk of loss.
                    </p>
                    <p>
                      <strong>Accredited Investor:</strong> You represent that you meet accredited investor criteria.
                    </p>
                    <p>
                      <strong>Fees:</strong> 2% annual management fee + 20% carry on profits.
                    </p>
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded border-border/50 mt-1"
                      defaultChecked
                    />
                    <span className="text-sm">I agree to the terms and understand the risks</span>
                  </label>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => setOnboardingStep("kyc")}
                    >
                      Back
                    </Button>
                    <Button
                      className="flex-1 gap-2"
                      onClick={() => setOnboardingStep("complete")}
                    >
                      Accept
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}

              {onboardingStep === "complete" && (
                <div className="space-y-6 text-center">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Welcome!</h2>
                    <p className="text-muted-foreground text-sm">
                      Check your email for next steps. You're now ready to invest.
                    </p>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => {
                      setShowOnboarding(false);
                      setOnboardingStep("email");
                      setEmail("");
                    }}
                  >
                    Start Exploring
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/50">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Seedly</h3>
              <p className="text-sm text-muted-foreground">
                Democratizing access to venture capital
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#how-it-works" className="hover:text-accent">How It Works</a></li>
                <li><a href="#startups" className="hover:text-accent">Projects</a></li>
                <li><a href="#" className="hover:text-accent">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-accent">About</a></li>
                <li><a href="#" className="hover:text-accent">Blog</a></li>
                <li><a href="#" className="hover:text-accent">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent">Privacy</a></li>
                <li><a href="#" className="hover:text-accent">Terms</a></li>
                <li><a href="#" className="hover:text-accent">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8">
            <p className="text-xs text-muted-foreground mb-4">
              <strong>Disclaimer:</strong> All investments involve risk. Seedly is not a
              registered broker-dealer. Securities are offered via licensed partners under
              applicable exemptions (Reg CF / Reg A+).
            </p>
            <p className="text-xs text-muted-foreground">
              © 2025 Seedly. All rights reserved. Developed by NSL (National Startup League).
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

