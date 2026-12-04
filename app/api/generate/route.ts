import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { model, prompt, type = "image" } = await req.json();

  // Default to image generation
  const endpoint = type === "video" 
    ? "https://api.oneaiapikey.com/v1/videos/generations"
    : "https://api.oneaiapikey.com/v1/images/generations";

  const body: any = {
    model,
    prompt,
  };

  if (type === "image") {
    body.n = 1;
    body.size = "1024x1024";
  } else {
    body.duration = 5;
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data);
}
