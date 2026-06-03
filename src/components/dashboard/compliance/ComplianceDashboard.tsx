import RegulatoryStatus from "./RegulatoryStatus";
import RiskAssessment from "./RiskAssessment";
import AuditTracking from "./AuditTracking";

export default function ComplianceDashboard() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">Governance & Risk</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Regulatory status, risk assessment, and complete audit trail.
        </p>
      </div>
      <RegulatoryStatus />
      <RiskAssessment />
      <AuditTracking />
    </div>
  );
}
