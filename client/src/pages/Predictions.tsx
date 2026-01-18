import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Flame, TrendingUp, Users, DollarSign, ArrowLeft, X, Zap, TrendingDown, ChevronUp, Wallet } from "lucide-react";
import { Link, useLocation } from "wouter";

interface Position {
  id: string;
  startup: string;
  type: "yes" | "no";
  amount: number;
  currentValue: number;
}

interface Market {
  id: string;
  startup: string;
  logo: string;
  question: string;
  yesPrice: number;
  noPrice: number;
  volume: number;
  bettorCount: number;
  isHot: boolean;
  category: string;
  trend24h: number[];
}

interface TickerItem {
  user: string;
  action: "bought" | "sold";
  market: string;
  amount: number;
  type: "yes" | "no";
}

const MOCK_MARKETS: Market[] = [
  {
    id: "1",
    startup: "OpenAI",
    logo: "🤖",
    question: "Will OpenAI release GPT-5 before Q4 2025?",
    yesPrice: 72,
    noPrice: 28,
    volume: 1200000,
    bettorCount: 2400,
    isHot: true,
    category: "Product Launch",
    trend24h: [65, 68, 70, 71, 72, 71, 72, 72, 71, 72],
  },
  {
    id: "2",
    startup: "SpaceX",
    logo: "🚀",
    question: "Will SpaceX land on Mars before 2030?",
    yesPrice: 65,
    noPrice: 35,
    volume: 950000,
    bettorCount: 1800,
    isHot: true,
    category: "Milestone",
    trend24h: [60, 61, 62, 63, 64, 65, 65, 65, 65, 65],
  },
  {
    id: "3",
    startup: "Stripe",
    logo: "💳",
    question: "Will Stripe reach $100B valuation by 2026?",
    yesPrice: 58,
    noPrice: 42,
    volume: 450000,
    bettorCount: 890,
    isHot: false,
    category: "Valuation",
    trend24h: [55, 56, 56, 57, 57, 58, 58, 58, 58, 58],
  },
  {
    id: "4",
    startup: "Figma",
    logo: "🎨",
    question: "Will Figma IPO in 2025?",
    yesPrice: 48,
    noPrice: 52,
    volume: 320000,
    bettorCount: 620,
    isHot: false,
    category: "IPO",
    trend24h: [50, 49, 49, 48, 48, 48, 48, 48, 48, 48],
  },
  {
    id: "5",
    startup: "Anthropic",
    logo: "🧠",
    question: "Will Claude 4 be released before Q2 2025?",
    yesPrice: 81,
    noPrice: 19,
    volume: 1500000,
    bettorCount: 3100,
    isHot: true,
    category: "Product Launch",
    trend24h: [75, 77, 78, 79, 80, 81, 81, 81, 81, 81],
  },
  {
    id: "6",
    startup: "Databricks",
    logo: "📊",
    question: "Will Databricks reach $50B valuation?",
    yesPrice: 62,
    noPrice: 38,
    volume: 280000,
    bettorCount: 540,
    isHot: false,
    category: "Valuation",
    trend24h: [60, 61, 61, 62, 62, 62, 62, 62, 62, 62],
  },
  {
    id: "7",
    startup: "Canva",
    logo: "🖼️",
    question: "Will Canva IPO before 2026?",
    yesPrice: 55,
    noPrice: 45,
    volume: 180000,
    bettorCount: 350,
    isHot: false,
    category: "IPO",
    trend24h: [54, 54, 55, 55, 55, 55, 55, 55, 55, 55],
  },
  {
    id: "8",
    startup: "Notion",
    logo: "📝",
    question: "Will Notion reach $10B valuation?",
    yesPrice: 71,
    noPrice: 29,
    volume: 520000,
    bettorCount: 1050,
    isHot: false,
    category: "Valuation",
    trend24h: [68, 69, 70, 70, 71, 71, 71, 71, 71, 71],
  },
];

const TICKER_ITEMS: TickerItem[] = [
  { user: "User88", action: "bought", market: "OpenAI GPT-5", amount: 500, type: "yes" },
  { user: "User12", action: "sold", market: "OpenAI GPT-5", amount: 1200, type: "yes" },
  { user: "User45", action: "bought", market: "SpaceX Mars", amount: 2500, type: "yes" },
  { user: "User99", action: "bought", market: "Claude 4", amount: 5000, type: "yes" },
  { user: "User23", action: "sold", market: "Figma IPO", amount: 800, type: "no" },
];

const TOP_WINNERS = [
  { rank: 1, user: "CryptoKing", pnl: 12500, pnlPercent: 45.2 },
  { rank: 2, user: "VCVenture", pnl: 9800, pnlPercent: 38.5 },
  { rank: 3, user: "TechSavvy", pnl: 7650, pnlPercent: 32.1 },
  { rank: 4, user: "MarketMaster", pnl: 6200, pnlPercent: 28.9 },
  { rank: 5, user: "PredictPro", pnl: 5100, pnlPercent: 24.3 },
];

const VOLUME_LEADERS = [
  { market: "OpenAI GPT-5", volume: 1200000 },
  { market: "Claude 4", volume: 1500000 },
  { market: "SpaceX Mars", volume: 950000 },
  { market: "Notion Valuation", volume: 520000 },
  { market: "Stripe Valuation", volume: 450000 },
];

function AnimatedNumber({ value, isPositive }: { value: number; isPositive: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let animationFrame: number;
    let current = 0;
    const target = value;
    const step = target / 30;

    const animate = () => {
      current += step;
      if (current < target) {
        setDisplayValue(Math.floor(current));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setDisplayValue(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [value]);

  return (
    <span className={isPositive ? "text-glow-green" : "text-glow-red"}>
      {isPositive ? "+" : ""}{displayValue}
    </span>
  );
}

function SparklineChart({ data }: { data: number[] }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((value - min) / range) * 100;
    return `${x},${y}`;
  }).join(" ");

  const isUp = data[data.length - 1] >= data[0];

  return (
    <svg viewBox="0 0 100 100" className="w-full h-12">
      <polyline
        points={points}
        fill="none"
        stroke={isUp ? "#00FF00" : "#FF1744"}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function LiveTicker() {
  const [displayItems, setDisplayItems] = useState<TickerItem[]>(TICKER_ITEMS);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayItems((prev) => {
        const newItems = [...prev.slice(1), prev[0]];
        return newItems;
      });
    }, 3000); // Faster ticker
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-black via-slate-900 to-black border-b border-green-500/30 overflow-hidden">
      <div className="flex items-center gap-4 px-4 py-3">
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-2 h-2 bg-green-400 rounded-full pulse-dot" />
          <span className="text-xs font-bold text-green-400">LIVE</span>
        </div>
        <div className="flex gap-8 overflow-hidden">
          {displayItems.map((item, idx) => (
            <div key={idx} className="flex-shrink-0 text-xs text-gray-300 whitespace-nowrap ticker-item">
              <span className={item.action === "bought" ? "text-green-400" : "text-red-400"}>
                {item.action === "bought" ? "🟢" : "🔴"}
              </span>
              {" "}
              <span className="font-bold">{item.user}</span> {item.action} ${item.amount.toLocaleString()} on{" "}
              <span className="text-white">{item.market}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedMarket({ market }: { market: Market }) {
  const [timeLeft, setTimeLeft] = useState("2d 14h 32m");

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(`${Math.floor(Math.random() * 3)}d ${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m`);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-xl border border-green-500/50 bg-gradient-to-br from-slate-900 via-black to-slate-900 p-8 mb-12 glow-pulse">
      <div className="absolute inset-0 bg-green-500/5 blur-3xl" />

      <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-5xl">{market.logo}</span>
            <div>
              <h2 className="text-2xl font-bold">{market.startup}</h2>
              <p className="text-sm text-gray-400">{market.category}</p>
            </div>
          </div>
          <p className="text-xl text-gray-300 mb-6">{market.question}</p>
          <div className="flex items-center gap-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">Ends in</p>
              <p className="text-2xl font-bold text-green-400">{timeLeft}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Volume</p>
              <p className="text-2xl font-bold text-green-400">${(market.volume / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <p className="text-sm text-gray-400 mb-2">Probability</p>
          <div className="text-7xl font-black text-green-400 mb-4 count-up">{market.yesPrice}%</div>
          <p className="text-lg text-gray-300">Chance of YES</p>

          <div className="w-full mt-6 h-3 rounded-full bg-gray-800 overflow-hidden border border-gray-700 relative">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-green-400 shimmer-bar"
              style={{ width: `${market.yesPrice}%` }}
            />
          </div>
          <div className="flex justify-between w-full mt-2 text-xs text-gray-400">
            <span>YES {market.yesPrice}%</span>
            <span>NO {market.noPrice}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Predictions() {
  const [, navigate] = useLocation();
  const [selectedMarket, setSelectedMarket] = useState<Market | null>(null);
  const [tradeType, setTradeType] = useState<"yes" | "no" | null>(null);
  const [amount, setAmount] = useState("");
  const [positions, setPositions] = useState<Position[]>([
    { id: "1", startup: "OpenAI", type: "yes", amount: 500, currentValue: 625 },
    { id: "2", startup: "SpaceX", type: "yes", amount: 750, currentValue: 812 },
  ]);
  const [showPositionsDrawer, setShowPositionsDrawer] = useState(false);
  const featuredMarket = MOCK_MARKETS[0];

  const totalExposure = positions.reduce((sum, pos) => sum + pos.amount, 0);
  const totalValue = positions.reduce((sum, pos) => sum + pos.currentValue, 0);
  const totalPnL = totalValue - totalExposure;
  const totalPnLPercent = ((totalPnL / totalExposure) * 100).toFixed(1);

  const handleBuy = (market: Market, type: "yes" | "no") => {
    setSelectedMarket(market);
    setTradeType(type);
  };

  const handleConfirmTrade = () => {
    if (amount && selectedMarket) {
      const newPosition: Position = {
        id: Date.now().toString(),
        startup: selectedMarket.startup,
        type: tradeType!,
        amount: parseInt(amount),
        currentValue: parseInt(amount) * (tradeType === "yes" ? selectedMarket.yesPrice : selectedMarket.noPrice) / 100,
      };
      setPositions([...positions, newPosition]);
    }
    setSelectedMarket(null);
    setTradeType(null);
    setAmount("");
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) return `$${(volume / 1000000).toFixed(1)}M`;
    if (volume >= 1000) return `$${(volume / 1000).toFixed(0)}k`;
    return `$${volume}`;
  };

  const potentialPayout = amount
    ? parseInt(amount) * (tradeType === "yes" ? selectedMarket!.yesPrice : selectedMarket!.noPrice) / 100
    : 0;
  const potentialProfit = potentialPayout - (amount ? parseInt(amount) : 0);

  return (
    <div className="min-h-screen bg-black text-foreground pb-32">
      <LiveTicker />

      <nav className="sticky top-0 z-50 border-b border-green-500/20 bg-black/80 backdrop-blur">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 text-gray-400 hover:text-green-400">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-green-400">Prediction Markets</h1>
          <div className="w-20" />
        </div>
      </nav>

      <div className="container py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <FeaturedMarket market={featuredMarket} />

            <h2 className="text-2xl font-bold mb-6 text-green-400">All Markets</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {MOCK_MARKETS.map((market) => (
                <Card
                  key={market.id}
                  onClick={() => navigate(`/market/${market.id}`, { replace: false })}
                  className={`p-6 border-2 transition-all cursor-pointer card-hover ${
                    market.isHot
                      ? "border-green-500/60 bg-gradient-to-br from-slate-900 to-black shadow-lg shadow-green-500/20"
                      : "border-gray-700 bg-slate-900/50 hover:border-green-500/40"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{market.logo}</span>
                      <div>
                        <h3 className="font-bold text-white">{market.startup}</h3>
                        <p className="text-xs text-gray-400">{market.category}</p>
                      </div>
                    </div>
                    {market.isHot && (
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/20 border border-green-500/60">
                        <div className="w-2 h-2 bg-green-400 rounded-full pulse-dot" />
                        <span className="text-xs font-bold text-green-400">Hot</span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm font-medium mb-6 text-gray-300 leading-snug">{market.question}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/40">
                      <p className="text-xs text-gray-400 mb-1">YES</p>
                      <p className="text-4xl font-black neon-green count-up">{market.yesPrice}%</p>
                    </div>
                    <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/40">
                      <p className="text-xs text-gray-400 mb-1">NO</p>
                      <p className="text-4xl font-black neon-red count-up">{market.noPrice}%</p>
                    </div>
                  </div>

                  <div className="mb-6 pb-6 border-b border-gray-700">
                    <p className="text-xs text-gray-400 mb-2">24h Trend</p>
                    <SparklineChart data={market.trend24h} />
                  </div>

                  <div className="space-y-2 mb-6 pb-6 border-b border-gray-700">
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      <span className="text-gray-400">Volume:</span>
                      <span className="font-bold text-green-400">{formatVolume(market.volume)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-green-400" />
                      <span className="text-gray-400">Bettors:</span>
                      <span className="font-bold text-green-400">{market.bettorCount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-black font-bold"
                      onClick={() => handleBuy(market, "yes")}
                    >
                      Buy Yes
                    </Button>
                    <Button
                      size="sm"
                      className="bg-red-600 hover:bg-red-700 text-white font-bold"
                      onClick={() => handleBuy(market, "no")}
                    >
                      Buy No
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6 border-green-500/30 bg-slate-900/50 sticky top-20">
              <h3 className="font-bold text-lg text-green-400 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Top Winners (24h)
              </h3>
              <div className="space-y-3">
                {TOP_WINNERS.map((winner) => (
                  <div key={winner.rank} className="flex items-center justify-between pb-3 border-b border-gray-700 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-black text-green-400">#{winner.rank}</span>
                      <span className="text-sm text-gray-300">{winner.user}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-400">+${(winner.pnl / 1000).toFixed(1)}k</p>
                      <p className="text-xs text-gray-400">+{winner.pnlPercent}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 border-green-500/30 bg-slate-900/50">
              <h3 className="font-bold text-lg text-green-400 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Volume Leaders
              </h3>
              <div className="space-y-3">
                {VOLUME_LEADERS.map((item, idx) => (
                  <div key={idx} className="pb-3 border-b border-gray-700 last:border-0">
                    <p className="text-sm text-gray-300 mb-1">{item.market}</p>
                    <p className="text-lg font-bold text-green-400">${(item.volume / 1000000).toFixed(1)}M</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* My Positions Bottom Bar (HUD) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 glass-morphism border-t border-green-500/30">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div>
              <p className="text-xs text-gray-400">My Exposure</p>
              <p className="text-xl font-bold text-white">${totalExposure.toLocaleString()}</p>
            </div>
            <div className="h-8 w-px bg-green-500/30" />
            <div>
              <p className="text-xs text-gray-400">Total P&L</p>
              <p className={`text-2xl font-black ${totalPnL >= 0 ? "text-glow-green" : "text-glow-red"}`}>
                <AnimatedNumber value={totalPnL} isPositive={totalPnL >= 0} /> ({totalPnLPercent}%)
              </p>
            </div>
          </div>

          <Button
            onClick={() => setShowPositionsDrawer(!showPositionsDrawer)}
            className="bg-green-600 hover:bg-green-700 text-black font-bold gap-2"
          >
            <Wallet className="w-4 h-4" />
            View Positions ({positions.length})
            <ChevronUp className={`w-4 h-4 transition-transform ${showPositionsDrawer ? "rotate-180" : ""}`} />
          </Button>
        </div>

        {/* Positions Drawer */}
        {showPositionsDrawer && (
          <div className="border-t border-green-500/30 bg-black/60 backdrop-blur">
            <div className="container py-4">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {positions.map((pos) => (
                  <Card key={pos.id} className="p-4 border-green-500/30 bg-slate-900/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-white">{pos.startup}</span>
                      <span className={`text-xs px-2 py-1 rounded ${pos.type === "yes" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                        {pos.type.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">Invested: ${pos.amount}</p>
                    <p className={`text-lg font-bold ${pos.currentValue >= pos.amount ? "text-green-400" : "text-red-400"}`}>
                      ${pos.currentValue.toFixed(0)}
                    </p>
                    <p className={`text-xs ${pos.currentValue >= pos.amount ? "text-green-400" : "text-red-400"}`}>
                      {pos.currentValue >= pos.amount ? "+" : ""}{(pos.currentValue - pos.amount).toFixed(0)}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Trading Modal */}
      {selectedMarket && tradeType && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur flex items-center justify-center z-50">
          <Card className="w-full max-w-md p-8 border-green-500/50 bg-slate-900">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-green-400">
                {tradeType === "yes" ? "Buy YES" : "Buy NO"}
              </h2>
              <button
                onClick={() => {
                  setSelectedMarket(null);
                  setTradeType(null);
                }}
                className="text-gray-400 hover:text-green-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 pb-6 border-b border-gray-700">
              <p className="text-sm text-gray-400 mb-2">Market</p>
              <p className="font-bold text-white">{selectedMarket.question}</p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2">Bet Amount</p>
              <div className="flex items-center gap-2 bg-black rounded-lg border border-green-500/30 px-4 py-3">
                <span className="text-green-400 font-bold">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="flex-1 bg-transparent outline-none text-white"
                />
              </div>
            </div>

            {amount && (
              <div className="mb-6 pb-6 border-b border-gray-700 bg-green-500/10 p-4 rounded-lg border border-green-500/30">
                <p className="text-sm text-gray-400 mb-2">Potential Payout</p>
                <div className="flex items-baseline gap-2 mb-2">
                  <p className="text-3xl font-black text-green-400">${potentialPayout.toFixed(2)}</p>
                </div>
                <p className="text-sm">
                  If you bet{" "}
                  <span className="font-bold text-white">${amount}</span>, you will win{" "}
                  <span className="font-bold text-green-400">
                    ${potentialProfit.toFixed(2)} (+{((potentialProfit / parseInt(amount)) * 100).toFixed(0)}%)
                  </span>
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
                onClick={() => {
                  setSelectedMarket(null);
                  setTradeType(null);
                }}
              >
                Cancel
              </Button>
              <Button
                className={`flex-1 font-bold ${
                  tradeType === "yes"
                    ? "bg-green-600 hover:bg-green-700 text-black"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
                onClick={handleConfirmTrade}
              >
                Confirm Bet
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
