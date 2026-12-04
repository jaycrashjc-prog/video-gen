import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { model, prompt } = await req.json();

  const res = await fetch("https://api.oneaiapikey.com/v1/videos/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      prompt,
      duration: 5,
    }),
  });

  const data = await res.json();
  return NextResponse.json(data);
}
