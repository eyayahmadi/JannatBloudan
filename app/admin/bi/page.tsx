"use client"

import { RequireAuth } from "@/components/auth/RequireAuth"
import { AdminPageFrame } from "@/components/site/AdminPageFrame"
import { BiStudioDashboard } from "@/components/admin/bi/BiStudioDashboard"

export default function AdminBiStudioPage() {
  return (
    <RequireAuth roles={["ADMIN", "STAFF"]}>
      <AdminPageFrame
        title="Studio BI & Prise de Décision Temps Réel"
        subtitle="Collecte opérationnelle ERP, visualisations multi-dimensions configurables et décisions actionnables."
      >
        <BiStudioDashboard />
      </AdminPageFrame>
    </RequireAuth>
  )
}
