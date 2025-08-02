"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface BackButtonProps {
  className?: string
  variant?: "default" | "outline" | "ghost" | "link" | "destructive" | "secondary"
  size?: "default" | "sm" | "lg" | "icon"
  label?: string
}

export function BackButton({ className = "", variant = "outline", size = "sm", label = "Back" }: BackButtonProps) {
  const router = useRouter()

  const goBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push("/")
    }
  }

  return (
    <Button variant={variant} size={size} onClick={goBack} className={`flex items-center gap-2 ${className}`}>
      <ArrowLeft className="w-4 h-4" />
      {label}
    </Button>
  )
}
