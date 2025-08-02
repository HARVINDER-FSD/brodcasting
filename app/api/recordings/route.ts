import { type NextRequest, NextResponse } from "next/server"

// In-memory storage (replace with database in production)
const recordings: Array<{
  id: string
  deviceId: string
  deviceName: string
  filename: string
  timestamp: string
  duration: string
  size: string
  category: string
  filePath: string
  status: "completed" | "processing" | "failed"
  thumbnail: string
}> = []

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("video") as File
    const deviceId = formData.get("deviceId") as string
    const deviceName = formData.get("deviceName") as string
    const category = formData.get("category") as string

    if (!file || !deviceId || !deviceName) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing required fields: video file, deviceId, and deviceName are required",
        },
        { status: 400 },
      )
    }

    // Validate file type
    if (!file.type.startsWith("video/")) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid file type. Only video files are allowed.",
        },
        { status: 400 },
      )
    }

    // Create recording entry
    const recording = {
      id: Date.now().toString(),
      deviceId,
      deviceName,
      filename: file.name,
      timestamp: new Date().toISOString(),
      duration: "00:00", // Would be extracted from video metadata
      size: formatFileSize(file.size),
      category: category || "General",
      filePath: `/recordings/${deviceId}/${Date.now()}_${file.name}`,
      status: "processing" as const,
      thumbnail: `/placeholder.svg?height=120&width=160&text=${encodeURIComponent(deviceName)}`,
    }

    recordings.push(recording)

    // Simulate processing time
    setTimeout(() => {
      const recordingIndex = recordings.findIndex((r) => r.id === recording.id)
      if (recordingIndex !== -1) {
        recordings[recordingIndex].status = "completed"
        // In real implementation, extract actual duration from video
        recordings[recordingIndex].duration = "45:32"
      }
    }, 3000)

    return NextResponse.json({
      success: true,
      message: "Recording uploaded successfully",
      recording,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Upload failed. Please try again.",
      },
      { status: 500 },
    )
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const deviceId = searchParams.get("deviceId")
  const category = searchParams.get("category")

  let filteredRecordings = recordings

  if (deviceId) {
    filteredRecordings = filteredRecordings.filter((r) => r.deviceId === deviceId)
  }

  if (category) {
    filteredRecordings = filteredRecordings.filter((r) => r.category === category)
  }

  return NextResponse.json({
    success: true,
    recordings: filteredRecordings,
  })
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}
