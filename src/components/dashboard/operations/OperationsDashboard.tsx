import ProcessMetrics from "./ProcessMetrics";
import ResourceUtilization from "./ResourceUtilization";
import SystemHealth from "./SystemHealth";

export default function OperationsDashboard() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">Operations Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Monitor transaction processing, resource utilization, and system health.
        </p>
      </div>
      <ProcessMetrics />
      <ResourceUtilization />
      <SystemHealth />
    </div>
  );
}
