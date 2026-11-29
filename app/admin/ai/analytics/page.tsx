"use client"

import { RequireAuth } from "@/components/auth/RequireAuth"
import { AdminPageFrame } from "@/components/site/AdminPageFrame"
import { BiStudioDashboard } from "@/components/admin/bi/BiStudioDashboard"

export default function AnalyticsAgentPage() {
  return (
    <RequireAuth roles={["ADMIN", "STAFF"]}>
      <AdminPageFrame
        title="Agent Analytics & Studio BI"
        subtitle="Collecte ERP quotidienne, visualisations intelligentes configurables et aide à la décision temps réel."
      >
        <BiStudioDashboard />
      </AdminPageFrame>
    </RequireAuth>
  )
}
