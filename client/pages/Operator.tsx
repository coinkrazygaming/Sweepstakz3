import Layout from "@/components/Layout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  Search,
  Filter,
  ToggleRight,
  TrendingUp,
  Users,
  Coins,
  Activity,
  Settings,
} from "lucide-react";
import { useState } from "react";

const mockGames = [
  {
    id: 1,
    name: "Gates of Olympus",
    provider: "Pragmatic Play",
    rtp: "96.5%",
    enabled: true,
    players: 1234,
  },
  {
    id: 2,
    name: "Book of Ra Deluxe",
    provider: "Novomatic",
    rtp: "95.1%",
    enabled: true,
    players: 891,
  },
  {
    id: 3,
    name: "Sweet Bonanza",
    provider: "Pragmatic Play",
    rtp: "96.48%",
    enabled: false,
    players: 0,
  },
  {
    id: 4,
    name: "Big Bass Bonanza",
    provider: "Pragmatic Play",
    rtp: "96.71%",
    enabled: true,
    players: 567,
  },
];

const mockChartData = [
  { day: "Mon", revenue: 4000, players: 240 },
  { day: "Tue", revenue: 3000, players: 221 },
  { day: "Wed", revenue: 2000, players: 229 },
  { day: "Thu", revenue: 2780, players: 200 },
  { day: "Fri", revenue: 1890, players: 229 },
  { day: "Sat", revenue: 2390, players: 200 },
  { day: "Sun", revenue: 3490, players: 321 },
];

export default function Operator() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Layout>
      {/* Header */}
      <div className="border-b border-border bg-card sticky top-16 z-40">
        <div className="section-container">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold">Operator Console</h1>
              <p className="text-muted-foreground mt-1">
                Manage your gaming platform, players, and analytics
              </p>
            </div>
            <button className="btn-primary">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
          </div>
        </div>
      </div>

      <main className="section-container">
        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 my-8">
          <div className="card-elevated p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Weekly Revenue</p>
                <p className="text-3xl font-bold">$23.5K</p>
              </div>
              <div className="w-12 h-12 bg-gaming-gold/10 rounded-lg flex items-center justify-center">
                <Coins className="w-6 h-6 text-gaming-gold" />
              </div>
            </div>
            <p className="text-xs text-gaming-success mt-3 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12% from last week
            </p>
          </div>

          <div className="card-elevated p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Active Players</p>
                <p className="text-3xl font-bold">3,892</p>
              </div>
              <div className="w-12 h-12 bg-gaming-purple/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-gaming-purple" />
              </div>
            </div>
            <p className="text-xs text-gaming-success mt-3 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +8% this week
            </p>
          </div>

          <div className="card-elevated p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Games Available</p>
                <p className="text-3xl font-bold">1,247</p>
              </div>
              <div className="w-12 h-12 bg-gaming-warning/10 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-gaming-warning" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Across 5+ providers
            </p>
          </div>

          <div className="card-elevated p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Session Time</p>
                <p className="text-3xl font-bold">24m</p>
              </div>
              <div className="w-12 h-12 bg-gaming-success/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-gaming-success" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Engagement up from 18m
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 my-8">
          <div className="card-elevated p-6">
            <h3 className="text-lg font-semibold mb-6">Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--gaming-gold))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--gaming-gold))", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card-elevated p-6">
            <h3 className="text-lg font-semibold mb-6">Player Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="players" fill="hsl(var(--gaming-purple))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Game Management */}
        <div className="my-8">
          <div className="card-elevated p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold">Game Catalog Management</h2>
              <button className="btn-primary w-full sm:w-auto">
                Add Game
              </button>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search games..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-gaming-purple"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors">
                <Filter className="w-5 h-5" />
                Filter
              </button>
            </div>

            {/* Games Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-semibold">Game Name</th>
                    <th className="text-left py-4 px-4 font-semibold">Provider</th>
                    <th className="text-left py-4 px-4 font-semibold">RTP</th>
                    <th className="text-left py-4 px-4 font-semibold">Active Players</th>
                    <th className="text-left py-4 px-4 font-semibold">Status</th>
                    <th className="text-left py-4 px-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {mockGames.map((game) => (
                    <tr key={game.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium">{game.name}</p>
                          <p className="text-xs text-muted-foreground">ID: {game.id}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">
                        {game.provider}
                      </td>
                      <td className="py-4 px-4 font-medium text-gaming-success">
                        {game.rtp}
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">
                        {game.players}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            game.enabled
                              ? "bg-gaming-success/10 text-gaming-success"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {game.enabled ? "Enabled" : "Disabled"}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="inline-flex items-center gap-2 text-gaming-purple hover:text-gaming-purple/80 transition-colors">
                          <ToggleRight className="w-4 h-4" />
                          <span className="text-xs">Toggle</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Provider Status */}
        <div className="card-elevated p-6 my-8">
          <h2 className="text-2xl font-bold mb-6">Provider Integration Status</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["Pragmatic Play", "BGaming", "Microgaming"].map((provider) => (
              <div
                key={provider}
                className="border border-border rounded-lg p-4 hover:border-gaming-purple/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="font-semibold">{provider}</p>
                  <span className="w-3 h-3 bg-gaming-success rounded-full" />
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  Connected • 342 games • Last sync: 2h ago
                </p>
                <button className="text-xs text-gaming-purple hover:text-gaming-purple/80 transition-colors">
                  View Details →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Spotlight */}
        <div className="card-outline p-8 my-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Full Operator Capabilities</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            This is a simplified operator console preview. The full platform includes: player
            lifecycle management, wallet controls, promotion management, KYC compliance tools,
            revenue analytics, provider reconciliation, and comprehensive audit logging.
          </p>
          <button className="btn-primary">Explore Full Console Features</button>
        </div>
      </main>
    </Layout>
  );
}
