"use client"

import { RequireAuth } from "@/components/auth/RequireAuth"
import { AdminPageFrame } from "@/components/site/AdminPageFrame"
import { OpsHubDashboard } from "@/components/admin/ops/OpsHubDashboard"

export default function AdminOpsHubPage() {
  return (
    <RequireAuth roles={["ADMIN", "STAFF"]}>
      <AdminPageFrame
        title="DevOps · DataOps · MLOps Hub"
        subtitle="Qualité des données ERP, Feature Store temps réel pour Multi-Agents IA, monitoring MLOps et CI/CD."
      >
        <OpsHubDashboard />
      </AdminPageFrame>
    </RequireAuth>
  )
}
