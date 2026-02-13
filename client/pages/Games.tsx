import Layout from "@/components/Layout";
import { Search, Filter } from "lucide-react";
import { useState } from "react";

export default function Games() {
  const [searchQuery, setSearchQuery] = useState("");

  const mockGames = [
    { id: 1, name: "Gates of Olympus", provider: "Pragmatic Play", rtp: "96.5%", category: "Slots" },
    { id: 2, name: "Book of Ra Deluxe", provider: "Novomatic", rtp: "95.1%", category: "Slots" },
    { id: 3, name: "Big Bass Bonanza", provider: "Pragmatic Play", rtp: "96.71%", category: "Slots" },
    { id: 4, name: "Sweet Bonanza", provider: "Pragmatic Play", rtp: "96.48%", category: "Slots" },
    { id: 5, name: "Live Blackjack", provider: "BGaming", rtp: "99.0%", category: "Table Games" },
    { id: 6, name: "Live Roulette", provider: "Playtech", rtp: "97.3%", category: "Table Games" },
  ];

  return (
    <Layout>
      {/* Header */}
      <div className="gradient-gaming text-white py-20">
        <div className="section-container">
          <h1 className="text-5xl font-bold mb-4">Game Catalog</h1>
          <p className="text-xl text-white/80 max-w-2xl">
            Access over 10,000 games from the world's leading providers
          </p>
        </div>
      </div>

      <main className="section-container py-12">
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-gaming-purple"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gaming-purple bg-transparent text-gaming-purple hover:bg-gaming-purple/10 transition-colors font-semibold">
            <Filter className="w-5 h-5" />
            Filter
          </button>
        </div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockGames.map((game) => (
            <div
              key={game.id}
              className="card-elevated p-6 hover:border-gaming-purple/50 hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="bg-gradient-gaming rounded-lg h-32 flex items-center justify-center mb-4">
                <span className="text-white font-bold text-lg">{game.name.substring(0, 2)}</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{game.name}</h3>
              <div className="space-y-2 text-sm mb-4">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Provider:</span> {game.provider}
                </p>
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">Category:</span> {game.category}
                </p>
                <p className="text-gaming-success font-semibold">RTP: {game.rtp}</p>
              </div>
              <button className="w-full btn-primary">
                Play Now
              </button>
            </div>
          ))}
        </div>

        {/* Placeholder Info */}
        <div className="card-outline p-8 mt-12 text-center">
          <h3 className="text-2xl font-bold mb-3">Full Game Catalog</h3>
          <p className="text-muted-foreground mb-6">
            This is a sample of available games. The complete platform includes advanced filtering by
            provider, RTP, volatility, category, jurisdiction support, and more. Continue prompting to
            expand this page with full catalog features.
          </p>
        </div>
      </main>
    </Layout>
  );
}
