import PortfolioSummary from "./PortfolioSummary";
import ClientList from "./ClientList";
import PerformanceInsights from "./PerformanceInsights";

export default function AdvisorDashboard() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">Advisor Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back, Sarah — here's your portfolio overview for today.
        </p>
      </div>
      <PortfolioSummary />
      <ClientList />
      <PerformanceInsights />
    </div>
  );
}
