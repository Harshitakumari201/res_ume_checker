import { NextRequest, NextResponse } from "next/server";

// This route proxies the uploaded file to the FastAPI backend.
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "File size too large. Please upload a file smaller than 10MB." },
        { status: 400 }
      );
    }

    // Forward to backend
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
    const backendEndpoint = `${backendUrl.replace(/\/$/, "")}/api/process-resume`;

    const forwardForm = new FormData();
    forwardForm.append("file", file, file .name || "upload");

    const res = await fetch(backendEndpoint, {
      method: "POST",
      body: forwardForm,
    });

    const data = await res.json().catch(() => ({ error: "Invalid JSON from backend" }));

    return new NextResponse(JSON.stringify(data), { status: res.status, headers: { "Content-Type": "application/json" } });
  } catch (error) {
    console.error("Error proxying to backend:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
