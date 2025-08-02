"use client"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertTriangle, Info } from "lucide-react"

interface ProductionAlertProps {
  type: "success" | "warning" | "info"
  title: string
  message: string
}

export function ProductionAlert({ type, title, message }: ProductionAlertProps) {
  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4" />
      case "warning":
        return <AlertTriangle className="h-4 w-4" />
      case "info":
        return <Info className="h-4 w-4" />
    }
  }

  const getStyles = () => {
    switch (type) {
      case "success":
        return "border-green-200 bg-green-50 text-green-800"
      case "warning":
        return "border-yellow-200 bg-yellow-50 text-yellow-800"
      case "info":
        return "border-blue-200 bg-blue-50 text-blue-800"
    }
  }

  return (
    <Alert className={getStyles()}>
      {getIcon()}
      <AlertDescription>
        <strong>{title}:</strong> {message}
      </AlertDescription>
    </Alert>
  )
}
