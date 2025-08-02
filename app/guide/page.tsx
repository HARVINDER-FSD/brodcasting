"use client"

import { ComprehensiveGuide } from "@/components/comprehensive-guide"
import { BackButton } from "@/components/back-button"

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <BackButton className="mb-4" />
        <ComprehensiveGuide />
      </div>
    </div>
  )
}
