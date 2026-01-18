import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Mail, User, FileText } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";

type OnboardingStep = "waitlist" | "kyc" | "agreement" | "complete";

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("waitlist");
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    investmentExperience: "beginner",
    accreditedInvestor: false,
    agreedToTerms: false,
  });

  const waitlistMutation = trpc.waitlist.join.useMutation();

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await waitlistMutation.mutateAsync({
        email: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        investmentExperience: formData.investmentExperience as any,
      });
      setCurrentStep("kyc");
    } catch (error) {
      console.error("Failed to join waitlist:", error);
    }
  };

  const handleKYCSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep("agreement");
  };

  const handleAgreementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.agreedToTerms) {
      setCurrentStep("complete");
    }
  };

  const steps = [
    { id: "waitlist", label: "Join Waitlist", icon: Mail },
    { id: "kyc", label: "Verify Identity", icon: User },
    { id: "agreement", label: "Accept Terms", icon: FileText },
    { id: "complete", label: "Complete", icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border/50 glass-effect sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">S</span>
              </div>
              <span className="font-bold">Seedly</span>
            </div>
          </Link>
          <div className="text-sm text-muted-foreground">
            Step {steps.findIndex((s) => s.id === currentStep) + 1} of {steps.length}
          </div>
        </div>
      </nav>

      {/* Progress Indicator */}
      <div className="border-b border-border bg-card/30">
        <div className="container py-8">
          <div className="flex items-center justify-between">
            {steps.map((step, idx) => {
              const stepIndex = steps.findIndex((s) => s.id === currentStep);
              const isActive = steps.findIndex((s) => s.id === step.id) === stepIndex;
              const isCompleted = steps.findIndex((s) => s.id === step.id) < stepIndex;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition ${
                        isCompleted || isActive
                          ? "bg-accent text-accent-foreground"
                          : "bg-card border border-border text-muted-foreground"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-bold">{idx + 1}</span>
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium text-center ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div
                      className={`h-1 flex-1 mx-2 rounded transition ${
                        isCompleted ? "bg-accent" : "bg-border"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="max-w-2xl mx-auto">
          {/* Step 1: Waitlist */}
          {currentStep === "waitlist" && (
            <Card className="p-8 border-border/50">
              <h1 className="text-3xl font-bold mb-2">Join the Seedly Waitlist</h1>
              <p className="text-muted-foreground mb-8">
                Be among the first to access curated venture investment opportunities
              </p>

              <form onSubmit={handleWaitlistSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      placeholder="John"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      placeholder="Doe"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Investment Experience
                  </label>
                  <select
                    value={formData.investmentExperience}
                    onChange={(e) =>
                      setFormData({ ...formData, investmentExperience: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="beginner">Beginner - Just starting out</option>
                    <option value="intermediate">
                      Intermediate - Some experience with stocks/funds
                    </option>
                    <option value="advanced">Advanced - Active investor</option>
                  </select>
                </div>

                <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
                  <p className="text-sm text-muted-foreground">
                    By joining the waitlist, you'll receive updates about new investment
                    opportunities and Seedly announcements. We respect your privacy and will
                    never share your information.
                  </p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2"
                  disabled={!formData.email || waitlistMutation.isPending}
                >
                  {waitlistMutation.isPending ? "Joining..." : "Join Waitlist"}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            </Card>
          )}

          {/* Step 2: KYC */}
          {currentStep === "kyc" && (
            <Card className="p-8 border-border/50">
              <h1 className="text-3xl font-bold mb-2">Verify Your Identity</h1>
              <p className="text-muted-foreground mb-8">
                We need to verify your identity to comply with securities regulations
              </p>

              <form onSubmit={handleKYCSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Date of Birth</label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Social Security Number
                    </label>
                    <input
                      type="password"
                      placeholder="XXX-XX-XXXX"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Street Address</label>
                  <input
                    type="text"
                    placeholder="123 Main St"
                    className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">City</label>
                    <input
                      type="text"
                      placeholder="San Francisco"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">State</label>
                    <input
                      type="text"
                      placeholder="CA"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">ZIP Code</label>
                    <input
                      type="text"
                      placeholder="94102"
                      className="w-full px-4 py-2 bg-input rounded-lg border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="bg-accent/5 p-4 rounded-lg border border-accent/20">
                  <p className="text-sm text-muted-foreground">
                    Your personal information is encrypted and stored securely. We use this
                    information only for identity verification and regulatory compliance.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={() => setCurrentStep("waitlist")}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 gap-2"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Step 3: Agreement */}
          {currentStep === "agreement" && (
            <Card className="p-8 border-border/50">
              <h1 className="text-3xl font-bold mb-2">Investment Agreement</h1>
              <p className="text-muted-foreground mb-8">
                Please review and accept the terms before proceeding
              </p>

              <form onSubmit={handleAgreementSubmit} className="space-y-6">
                <div className="bg-card/50 p-6 rounded-lg border border-border/50 max-h-96 overflow-y-auto">
                  <h3 className="font-bold mb-4">Seedly Investment Agreement</h3>
                  <div className="space-y-4 text-sm text-muted-foreground">
                    <p>
                      This Investment Agreement ("Agreement") is entered into between you
                      ("Investor") and Seedly, Inc. ("Company").
                    </p>
                    <p>
                      <strong>1. Risk Disclosure:</strong> All investments involve substantial
                      risk of loss. Venture capital investments are highly speculative and may
                      result in total loss of capital.
                    </p>
                    <p>
                      <strong>2. Accredited Investor Status:</strong> You represent that you are
                      an accredited investor as defined by SEC regulations, or that you are
                      investing through a qualified offering.
                    </p>
                    <p>
                      <strong>3. Investment Terms:</strong> Your investment will be held in a
                      Special Purpose Vehicle (SPV) that owns equity in the selected startup.
                    </p>
                    <p>
                      <strong>4. Liquidity:</strong> Venture investments are illiquid. You should
                      not expect to be able to sell your investment for many years.
                    </p>
                    <p>
                      <strong>5. Fees:</strong> Seedly charges a management fee of 2% annually on
                      assets under management, plus a 20% carry on profits.
                    </p>
                    <p>
                      <strong>6. Regulatory Compliance:</strong> This offering is made under
                      Regulation CF and/or Regulation A+ exemptions from SEC registration.
                    </p>
                    <p>
                      By signing this agreement, you acknowledge that you have read and
                      understood all terms and conditions.
                    </p>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreedToTerms}
                    onChange={(e) =>
                      setFormData({ ...formData, agreedToTerms: e.target.checked })
                    }
                    className="w-5 h-5 rounded border-border/50 mt-1"
                  />
                  <span className="text-sm">
                    I have read and agree to the Investment Agreement and understand the risks
                    associated with venture capital investing.
                  </span>
                </label>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={() => setCurrentStep("kyc")}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 gap-2"
                    disabled={!formData.agreedToTerms}
                  >
                    Accept & Continue
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Step 4: Complete */}
          {currentStep === "complete" && (
            <Card className="p-8 border-border/50 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-accent" />
                </div>
              </div>

              <div>
                <h1 className="text-3xl font-bold mb-2">Welcome to Seedly!</h1>
                <p className="text-lg text-muted-foreground">
                  Your account has been successfully created
                </p>
              </div>

              <div className="bg-accent/5 p-6 rounded-lg border border-accent/20 text-left space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email Confirmation</p>
                  <p className="font-medium">{formData.email}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Check your email for a confirmation link and next steps
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-muted-foreground">
                  You're now ready to explore and invest in curated startup opportunities.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/" className="flex-1">
                    <Button variant="outline" size="lg" className="w-full">
                      Back to Home
                    </Button>
                  </Link>
                  <Button size="lg" className="flex-1 gap-2">
                    Browse Projects
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="text-xs text-muted-foreground pt-4 border-t border-border/50">
                <p>
                  You'll receive an email with your account details and instructions for
                  funding your account.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

