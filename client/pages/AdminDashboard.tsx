import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  LogOut,
  Users,
  Coins,
  Gamepad2,
  TrendingUp,
  Filter,
  Search,
  Plus,
  Edit2,
  Trash2,
  Shield,
  Database,
  Settings,
} from "lucide-react";

interface DashboardData {
  summary: {
    totalPlayers: number;
    totalSessions: number;
    totalGames: number;
    totalProviders: number;
    totalRevenue: number;
    totalGoldDistributed: number;
    totalSweepDistributed: number;
    recentSessions: any[];
    topPlayers: any[];
  };
}

const chartData = [
  { name: "Mon", revenue: 4000, players: 240 },
  { name: "Tue", revenue: 3000, players: 221 },
  { name: "Wed", revenue: 2000, players: 229 },
  { name: "Thu", revenue: 2780, players: 200 },
  { name: "Fri", revenue: 1890, players: 229 },
  { name: "Sat", revenue: 2390, players: 200 },
  { name: "Sun", revenue: 3490, players: 321 },
];

const COLORS = ["#a855f7", "#fcd34d", "#22c55e", "#f97316"];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "players" | "games" | "settings">(
    "overview"
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [players, setPlayers] = useState<any[]>([]);
  const [games, setGames] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("auth_token");
        const response = await fetch("/api/admin/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Failed to fetch dashboard");
        const data = await response.json();
        setDashboardData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error loading dashboard");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  // Fetch players
  useEffect(() => {
    if (activeTab === "players") {
      const fetchPlayers = async () => {
        try {
          const token = localStorage.getItem("auth_token");
          const response = await fetch("/api/admin/players", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (response.ok) {
            const data = await response.json();
            setPlayers(data.players || []);
          }
        } catch (err) {
          console.error("Error fetching players:", err);
        }
      };
      fetchPlayers();
    }
  }, [activeTab]);

  // Fetch games
  useEffect(() => {
    if (activeTab === "games") {
      const fetchGames = async () => {
        try {
          const token = localStorage.getItem("auth_token");
          const response = await fetch("/api/admin/games", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (response.ok) {
            const data = await response.json();
            setGames(data.games || []);
          }
        } catch (err) {
          console.error("Error fetching games:", err);
        }
      };
      fetchGames();
    }
  }, [activeTab]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleToggleGame = async (gameId: string) => {
    try {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`/api/admin/games/${gameId}/toggle`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setGames((prev) =>
          prev.map((g) => (g.id === gameId ? data.game : g))
        );
      }
    } catch (err) {
      console.error("Error toggling game:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-gaming-purple border-t-gaming-gold animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-gaming rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">LC</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">LuckyConnect Admin</h1>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-border bg-card sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {[
              { id: "overview" as const, label: "Overview", icon: TrendingUp },
              { id: "players" as const, label: "Players", icon: Users },
              { id: "games" as const, label: "Games", icon: Gamepad2 },
              { id: "settings" as const, label: "Settings", icon: Settings },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                  activeTab === id
                    ? "border-gaming-purple text-gaming-purple"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Overview Tab */}
        {activeTab === "overview" && dashboardData && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="card-elevated p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Players</p>
                    <p className="text-3xl font-bold">
                      {dashboardData.summary.totalPlayers}
                    </p>
                  </div>
                  <Users className="w-10 h-10 text-gaming-purple/30" />
                </div>
              </div>

              <div className="card-elevated p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Sessions</p>
                    <p className="text-3xl font-bold">
                      {dashboardData.summary.totalSessions}
                    </p>
                  </div>
                  <Gamepad2 className="w-10 h-10 text-gaming-purple/30" />
                </div>
              </div>

              <div className="card-elevated p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Games</p>
                    <p className="text-3xl font-bold">
                      {dashboardData.summary.totalGames}
                    </p>
                  </div>
                  <Database className="w-10 h-10 text-gaming-purple/30" />
                </div>
              </div>

              <div className="card-elevated p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold">
                      ${(dashboardData.summary.totalRevenue / 100).toFixed(2)}
                    </p>
                  </div>
                  <Coins className="w-10 h-10 text-gaming-gold/30" />
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="card-elevated p-6">
                <h3 className="text-lg font-semibold mb-6">Revenue Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--gaming-gold))"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="card-elevated p-6">
                <h3 className="text-lg font-semibold mb-6">Player Activity</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="players"
                      fill="hsl(var(--gaming-purple))"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Distribution */}
            <div className="card-elevated p-6">
              <h3 className="text-lg font-semibold mb-6">Currency Distribution</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-muted-foreground mb-2">Gold Coins</p>
                  <p className="text-3xl font-bold text-gaming-gold">
                    {dashboardData.summary.totalGoldDistributed}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground mb-2">Sweep Coins</p>
                  <p className="text-3xl font-bold text-gaming-success">
                    {dashboardData.summary.totalSweepDistributed}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground mb-2">Active Providers</p>
                  <p className="text-3xl font-bold text-gaming-purple">
                    {dashboardData.summary.totalProviders}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Players Tab */}
        {activeTab === "players" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Players</h2>
              <button className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Player
              </button>
            </div>

            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search players..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-gaming-purple"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>

            <div className="card-elevated overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 font-semibold">Email</th>
                    <th className="text-left py-3 px-4 font-semibold">Balance</th>
                    <th className="text-left py-3 px-4 font-semibold">KYC Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((player) => (
                    <tr key={player.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{player.username}</td>
                      <td className="py-3 px-4 text-muted-foreground">{player.email}</td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          <p className="text-gaming-gold">
                            G: {player.balance.gold}
                          </p>
                          <p className="text-gaming-success">
                            S: {player.balance.sweep}
                          </p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            player.kyc_status === "approved"
                              ? "bg-gaming-success/10 text-gaming-success"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {player.kyc_status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-gaming-purple hover:text-gaming-purple/80">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Games Tab */}
        {activeTab === "games" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Games Catalog</h2>

            <div className="card-elevated overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 font-semibold">Provider</th>
                    <th className="text-left py-3 px-4 font-semibold">RTP</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {games.slice(0, 10).map((game) => (
                    <tr key={game.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 px-4 font-medium">{game.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {game.providerId}
                      </td>
                      <td className="py-3 px-4 text-gaming-success">{game.rtp}%</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                            game.enabled
                              ? "bg-gaming-success/10 text-gaming-success"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {game.enabled ? "Enabled" : "Disabled"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleToggleGame(game.id)}
                          className="text-gaming-purple hover:text-gaming-purple/80"
                        >
                          Toggle
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Admin Settings</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-elevated p-6">
                <h3 className="text-lg font-semibold mb-4">System Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Platform Version</span>
                    <span className="font-medium">1.0.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Admin User</span>
                    <span className="font-medium">{user?.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Database Status</span>
                    <span className="font-medium text-gaming-success">Connected</span>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full btn-outline justify-center">
                    Export Data
                  </button>
                  <button className="w-full btn-outline justify-center">
                    Generate Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
