import { type NextRequest, NextResponse } from "next/server"

// In-memory storage (replace with database in production)
const devices: Array<{
  id: string
  name: string
  mobileNumber: string
  status: "live" | "recording" | "offline"
  lastSeen: string
  streamUrl?: string
  qrCode?: string
  recordingCount: number
  currentViewers: number
  streamQuality: string
  connectedAt: string
}> = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { deviceId, name, mobileNumber, action } = body

    console.log("Device API POST request:", { deviceId, name, mobileNumber, action })

    switch (action) {
      case "register":
        // Register a new device
        const existingDeviceIndex = devices.findIndex((d) => d.id === deviceId)
        if (existingDeviceIndex !== -1) {
          // Update existing device
          devices[existingDeviceIndex] = {
            ...devices[existingDeviceIndex],
            name: name || devices[existingDeviceIndex].name,
            mobileNumber: mobileNumber || devices[existingDeviceIndex].mobileNumber,
            status: "live",
            lastSeen: new Date().toLocaleString(),
          }
          console.log("Updated existing device:", devices[existingDeviceIndex])
        } else {
          // Create new device
          const newDevice = {
            id: deviceId,
            name: name || `Device ${deviceId}`,
            mobileNumber: mobileNumber || "Unknown",
            status: "live" as const,
            lastSeen: new Date().toLocaleString(),
            streamUrl: `wss://stream.example.com/${deviceId}`,
            qrCode: generateQRCodeData(deviceId, name, mobileNumber),
            recordingCount: 0,
            currentViewers: 1,
            streamQuality: "720p",
            connectedAt: new Date().toLocaleString(),
          }
          devices.push(newDevice)
          console.log("Created new device:", newDevice)
        }

        const registeredDevice = devices.find((d) => d.id === deviceId)
        return NextResponse.json({
          success: true,
          message: "Device registered successfully",
          device: registeredDevice,
        })

      case "connect":
        // Connect to an existing device by mobile number or device ID
        let targetDevice = devices.find((d) => d.id === deviceId || d.mobileNumber === mobileNumber)

        if (!targetDevice && mobileNumber) {
          // If device doesn't exist, create it
          const newDeviceId = deviceId || `DEV-${Math.random().toString(36).substr(2, 8).toUpperCase()}`
          const newDevice = {
            id: newDeviceId,
            name: `Device ${mobileNumber}`,
            mobileNumber: mobileNumber,
            status: "live" as const,
            lastSeen: new Date().toLocaleString(),
            streamUrl: `wss://stream.example.com/${newDeviceId}`,
            qrCode: generateQRCodeData(newDeviceId, `Device ${mobileNumber}`, mobileNumber),
            recordingCount: 0,
            currentViewers: 1,
            streamQuality: "720p",
            connectedAt: new Date().toLocaleString(),
          }
          devices.push(newDevice)
          targetDevice = newDevice
          console.log("Created device from connection request:", newDevice)
        }

        if (targetDevice) {
          targetDevice.status = "live"
          targetDevice.lastSeen = new Date().toLocaleString()
          targetDevice.currentViewers = Math.max(1, targetDevice.currentViewers)

          console.log("Connected to device:", targetDevice)
          return NextResponse.json({
            success: true,
            message: "Connected to device successfully",
            device: targetDevice,
          })
        } else {
          console.log("Device not found for connection")
          return NextResponse.json(
            {
              success: false,
              message: "Device not found. Please make sure the device is set up first.",
            },
            { status: 404 },
          )
        }

      case "updateStatus":
        // Update device status
        const deviceToUpdate = devices.find((d) => d.id === deviceId)
        if (deviceToUpdate) {
          deviceToUpdate.status = body.status
          deviceToUpdate.lastSeen = new Date().toLocaleString()
          if (body.status === "recording") {
            deviceToUpdate.recordingCount += 1
          }
          console.log("Updated device status:", deviceToUpdate)
          return NextResponse.json({
            success: true,
            message: "Status updated successfully",
            device: deviceToUpdate,
          })
        } else {
          console.log("Device not found for status update:", deviceId)
          return NextResponse.json(
            {
              success: false,
              message: "Device not found",
            },
            { status: 404 },
          )
        }

      case "heartbeat":
        // Keep device alive
        const heartbeatDevice = devices.find((d) => d.id === deviceId)
        if (heartbeatDevice) {
          heartbeatDevice.lastSeen = new Date().toLocaleString()
          heartbeatDevice.status = body.status || heartbeatDevice.status
          return NextResponse.json({
            success: true,
            message: "Heartbeat received",
            device: heartbeatDevice,
          })
        }
        break

      default:
        console.log("Invalid action:", action)
        return NextResponse.json(
          {
            success: false,
            message: "Invalid action",
          },
          { status: 400 },
        )
    }
  } catch (error) {
    console.error("Device API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const deviceId = searchParams.get("deviceId")

    // Update offline status for devices not seen recently
    const now = new Date()
    devices.forEach((device) => {
      const lastSeenTime = new Date(device.lastSeen)
      const timeDiff = now.getTime() - lastSeenTime.getTime()
      const minutesDiff = timeDiff / (1000 * 60)

      if (minutesDiff > 2 && device.status !== "offline") {
        device.status = "offline"
        device.currentViewers = 0
      }
    })

    if (deviceId) {
      const device = devices.find((d) => d.id === deviceId)
      if (device) {
        return NextResponse.json({
          success: true,
          device,
        })
      } else {
        return NextResponse.json(
          {
            success: false,
            message: "Device not found",
          },
          { status: 404 },
        )
      }
    }

    console.log("Returning devices list:", devices.length, "devices")
    return NextResponse.json({
      success: true,
      devices,
      count: devices.length,
    })
  } catch (error) {
    console.error("Device GET error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const deviceId = searchParams.get("deviceId")

    if (!deviceId) {
      return NextResponse.json(
        {
          success: false,
          message: "Device ID required",
        },
        { status: 400 },
      )
    }

    const deviceIndex = devices.findIndex((d) => d.id === deviceId)
    if (deviceIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          message: "Device not found",
        },
        { status: 404 },
      )
    }

    const removedDevice = devices.splice(deviceIndex, 1)[0]
    console.log("Removed device:", removedDevice)

    return NextResponse.json({
      success: true,
      message: "Device removed successfully",
      device: removedDevice,
    })
  } catch (error) {
    console.error("Device deletion error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 },
    )
  }
}

function generateQRCodeData(deviceId: string, name: string, mobileNumber: string): string {
  return JSON.stringify({
    deviceId,
    classroomName: name,
    mobileNumber,
    type: "classroom-device",
    timestamp: Date.now(),
  })
}
