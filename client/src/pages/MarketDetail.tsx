import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, Users, DollarSign, Clock } from "lucide-react";
import { Link, useParams } from "wouter";

interface ChartDataPoint {
  timestamp: number;
  price: number;
}

interface ActivityItem {
  id: string;
  user: string;
  type: "yes" | "no";
  amount: number;
  shares: number;
  timestamp: string;
}

const MARKET_DATA: Record<string, any> = {
  "1": {
    id: "1",
    startup: "OpenAI",
    logo: "🤖",
    question: "Will OpenAI release GPT-5 before Q4 2025?",
    yesPrice: 72,
    noPrice: 28,
    volume: 1200000,
    bettorCount: 2400,
    category: "Product Launch",
    description: "OpenAI's next major language model release",
    resolutionRules: "Market resolves to YES if OpenAI announces and releases GPT-5 (or a model explicitly named as such) before 11:59 PM UTC on December 31, 2025. The model must be available to the public or enterprise customers. If no such release occurs by this date, the market resolves to NO.",
    historicalData: {
      "1H": [
        { timestamp: 0, price: 70 },
        { timestamp: 10, price: 71 },
        { timestamp: 20, price: 70.5 },
        { timestamp: 30, price: 71.5 },
        { timestamp: 40, price: 72 },
        { timestamp: 50, price: 71.8 },
        { timestamp: 60, price: 72 },
      ],
      "1D": [
        { timestamp: 0, price: 65 },
        { timestamp: 240, price: 66 },
        { timestamp: 480, price: 68 },
        { timestamp: 720, price: 69 },
        { timestamp: 960, price: 70 },
        { timestamp: 1200, price: 71 },
        { timestamp: 1440, price: 72 },
      ],
      "1W": [
        { timestamp: 0, price: 60 },
        { timestamp: 1440, price: 62 },
        { timestamp: 2880, price: 64 },
        { timestamp: 4320, price: 66 },
        { timestamp: 5760, price: 68 },
        { timestamp: 7200, price: 70 },
        { timestamp: 8640, price: 72 },
      ],
      "All": [
        { timestamp: 0, price: 45 },
        { timestamp: 10080, price: 50 },
        { timestamp: 20160, price: 55 },
        { timestamp: 30240, price: 60 },
        { timestamp: 40320, price: 65 },
        { timestamp: 50400, price: 68 },
        { timestamp: 60480, price: 72 },
      ],
    },
    activities: [
      { id: "1", user: "Alice", type: "yes", amount: 500, shares: 694, timestamp: "2 min ago" },
      { id: "2", user: "Bob", type: "no", amount: 1000, shares: 3571, timestamp: "5 min ago" },
      { id: "3", user: "Charlie", type: "yes", amount: 250, shares: 347, timestamp: "8 min ago" },
      { id: "4", user: "Diana", type: "yes", amount: 2000, shares: 2778, timestamp: "12 min ago" },
      { id: "5", user: "Eve", type: "no", amount: 750, shares: 2679, timestamp: "15 min ago" },
    ],
  },
  "2": {
    id: "2",
    startup: "SpaceX",
    logo: "🚀",
    question: "Will SpaceX land on Mars before 2030?",
    yesPrice: 65,
    noPrice: 35,
    volume: 950000,
    bettorCount: 1800,
    category: "Milestone",
    description: "SpaceX's ambitious Mars landing goal",
    resolutionRules: "Market resolves to YES if SpaceX successfully lands a crewed or uncrewed spacecraft on Mars before 11:59 PM UTC on December 31, 2029. The landing must be confirmed by official SpaceX announcement and credible news sources.",
    historicalData: {
      "1H": [
        { timestamp: 0, price: 63 },
        { timestamp: 10, price: 64 },
        { timestamp: 20, price: 64.5 },
        { timestamp: 30, price: 65 },
        { timestamp: 40, price: 65.2 },
        { timestamp: 50, price: 65.1 },
        { timestamp: 60, price: 65 },
      ],
      "1D": [
        { timestamp: 0, price: 60 },
        { timestamp: 240, price: 61 },
        { timestamp: 480, price: 62 },
        { timestamp: 720, price: 63 },
        { timestamp: 960, price: 64 },
        { timestamp: 1200, price: 64.5 },
        { timestamp: 1440, price: 65 },
      ],
      "1W": [
        { timestamp: 0, price: 55 },
        { timestamp: 1440, price: 57 },
        { timestamp: 2880, price: 59 },
        { timestamp: 4320, price: 61 },
        { timestamp: 5760, price: 63 },
        { timestamp: 7200, price: 64 },
        { timestamp: 8640, price: 65 },
      ],
      "All": [
        { timestamp: 0, price: 40 },
        { timestamp: 10080, price: 45 },
        { timestamp: 20160, price: 50 },
        { timestamp: 30240, price: 55 },
        { timestamp: 40320, price: 60 },
        { timestamp: 50400, price: 63 },
        { timestamp: 60480, price: 65 },
      ],
    },
    activities: [
      { id: "1", user: "Frank", type: "yes", amount: 1500, shares: 2308, timestamp: "3 min ago" },
      { id: "2", user: "Grace", type: "yes", amount: 800, shares: 1231, timestamp: "7 min ago" },
      { id: "3", user: "Henry", type: "no", amount: 600, shares: 1714, timestamp: "10 min ago" },
      { id: "4", user: "Iris", type: "yes", amount: 1200, shares: 1846, timestamp: "14 min ago" },
      { id: "5", user: "Jack", type: "no", amount: 900, shares: 2571, timestamp: "18 min ago" },
    ],
  },
};

function PriceChart({ data, timeRange }: { data: ChartDataPoint[]; timeRange: string }) {
  if (!data || data.length === 0) return null;

  const minPrice = Math.min(...data.map((d) => d.price));
  const maxPrice = Math.max(...data.map((d) => d.price));
  const priceRange = maxPrice - minPrice || 1;

  const points = data.map((point, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((point.price - minPrice) / priceRange) * 100;
    return `${x},${y}`;
  }).join(" ");

  const isUp = data[data.length - 1].price >= data[0].price;

  return (
    <div className="w-full h-80 relative">
      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
        {/* Grid lines */}
        <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(0,255,0,0.1)" strokeWidth="0.5" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(0,255,0,0.1)" strokeWidth="0.5" />
        <line x1="0" y1="75" x2="100" y2="75" stroke="rgba(0,255,0,0.1)" strokeWidth="0.5" />

        {/* Fill area under curve */}
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isUp ? "rgba(0,255,0,0.3)" : "rgba(255,23,68,0.3)"} />
            <stop offset="100%" stopColor={isUp ? "rgba(0,255,0,0.05)" : "rgba(255,23,68,0.05)"} />
          </linearGradient>
        </defs>
        <polygon
          points={`0,100 ${points} 100,100`}
          fill="url(#chartGradient)"
        />

        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke={isUp ? "#00FF00" : "#FF1744"}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />

        {/* Dots at data points */}
        {data.map((point, i) => {
          const x = (i / (data.length - 1)) * 100;
          const y = 100 - ((point.price - minPrice) / priceRange) * 100;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="1.5"
              fill={isUp ? "#00FF00" : "#FF1744"}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      {/* Price labels */}
      <div className="absolute top-2 right-2 text-sm font-bold text-green-400">
        ${maxPrice.toFixed(0)}
      </div>
      <div className="absolute bottom-2 right-2 text-sm font-bold text-gray-400">
        ${minPrice.toFixed(0)}
      </div>
    </div>
  );
}

export default function MarketDetail() {
  const { id } = useParams();
  const market = MARKET_DATA[id || "1"];
  const [tradeType, setTradeType] = useState<"yes" | "no">("yes");
  const [amount, setAmount] = useState("");
  const [timeRange, setTimeRange] = useState<"1H" | "1D" | "1W" | "All">("1D");

  const chartData = useMemo(() => {
    if (!market || !market.historicalData) return [];
    return market.historicalData[timeRange] || [];
  }, [market, timeRange]);

  const currentPrice = market ? (tradeType === "yes" ? market.yesPrice : market.noPrice) : 0;
  const estimatedShares = amount ? Math.floor(parseInt(amount) / (currentPrice / 100)) : 0;
  const potentialPayout = estimatedShares * (currentPrice / 100);

  if (!market) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Market not found</p>
          <Link href="/predictions">
            <Button className="bg-green-600 hover:bg-green-700">Back to Markets</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-foreground pb-8">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-green-500/20 bg-black/80 backdrop-blur">
        <div className="container flex items-center justify-between h-16">
          <Link href="/predictions">
            <Button variant="ghost" size="sm" className="gap-2 text-gray-400 hover:text-green-400">
              <ArrowLeft className="w-4 h-4" />
              Back to Markets
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-green-400">{market.startup}</h1>
          <div className="w-20" />
        </div>
      </nav>

      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Analysis */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="flex items-start gap-6">
              <span className="text-6xl">{market.logo}</span>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">{market.question}</h2>
                <p className="text-gray-400 mb-4">{market.description}</p>
                <div className="flex items-center gap-8">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Current Probability</p>
                    <p className="text-5xl font-black text-green-400">{market.yesPrice}%</p>
                  </div>
                  <div className="h-16 w-px bg-green-500/30" />
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Volume</p>
                    <p className="text-2xl font-bold text-green-400">${(market.volume / 1000000).toFixed(1)}M</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Traders</p>
                    <p className="text-2xl font-bold text-green-400">{market.bettorCount.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart Section */}
            <Card className="p-6 border-green-500/30 bg-slate-900/50">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-green-400 mb-4">Price History</h3>
                <div className="flex gap-2 mb-4">
                  {(["1H", "1D", "1W", "All"] as const).map((range) => (
                    <Button
                      key={range}
                      size="sm"
                      onClick={() => setTimeRange(range)}
                      className={`${
                        timeRange === range
                          ? "bg-green-600 hover:bg-green-700 text-black"
                          : "bg-slate-800 hover:bg-slate-700 text-gray-300"
                      }`}
                    >
                      {range}
                    </Button>
                  ))}
                </div>
              </div>
              <PriceChart data={chartData} timeRange={timeRange} />
            </Card>

            {/* Resolution Rules */}
            <Card className="p-6 border-green-500/30 bg-slate-900/50">
              <h3 className="text-xl font-bold text-green-400 mb-4">Resolution Rules</h3>
              <p className="text-gray-300 leading-relaxed">{market.resolutionRules}</p>
            </Card>

            {/* Activity Feed */}
            <Card className="p-6 border-green-500/30 bg-slate-900/50">
              <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {market.activities.map((activity: ActivityItem) => (
                  <div key={activity.id} className="flex items-center justify-between pb-3 border-b border-gray-700 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${activity.type === "yes" ? "bg-green-400" : "bg-red-400"}`} />
                      <div>
                        <p className="font-bold text-white">{activity.user}</p>
                        <p className="text-xs text-gray-400">
                          Bought ${activity.amount} of {activity.type.toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-300">{activity.shares} shares</p>
                      <p className="text-xs text-gray-400">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Trading Panel */}
          <div>
            <Card className="p-6 border-green-500/30 bg-slate-900/50 sticky top-24">
              {/* Tabs */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                <Button
                  onClick={() => setTradeType("yes")}
                  className={`${
                    tradeType === "yes"
                      ? "bg-green-600 hover:bg-green-700 text-black"
                      : "bg-slate-800 hover:bg-slate-700 text-gray-300"
                  } font-bold`}
                >
                  Buy YES
                </Button>
                <Button
                  onClick={() => setTradeType("no")}
                  className={`${
                    tradeType === "no"
                      ? "bg-red-600 hover:bg-red-700 text-white"
                      : "bg-slate-800 hover:bg-slate-700 text-gray-300"
                  } font-bold`}
                >
                  Buy NO
                </Button>
              </div>

              {/* Amount Input */}
              <div className="mb-6">
                <label className="text-sm text-gray-400 mb-2 block">Enter Amount (USD)</label>
                <div className="flex items-center gap-2 bg-black rounded-lg border border-green-500/30 px-4 py-3">
                  <span className="text-green-400 font-bold">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="flex-1 bg-transparent outline-none text-white"
                  />
                </div>
              </div>

              {/* Summary Block */}
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-700">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Avg Price</span>
                  <span className="font-bold text-white">${(currentPrice / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Est. Shares</span>
                  <span className="font-bold text-white">{estimatedShares.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Potential Payout</span>
                  <span className={`text-lg font-black ${tradeType === "yes" ? "text-green-400" : "text-red-400"}`}>
                    ${potentialPayout.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <Button
                className={`w-full py-6 font-bold text-lg ${
                  tradeType === "yes"
                    ? "bg-green-600 hover:bg-green-700 text-black"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
              >
                Place Bet
              </Button>

              {/* Info */}
              <p className="text-xs text-gray-400 text-center mt-4">
                {tradeType === "yes" ? "Betting on YES" : "Betting on NO"}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
