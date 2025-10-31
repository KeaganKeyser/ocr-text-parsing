import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Parse the JSON body from the request
    const data = await request.json();

    const match = data.body?.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
const jsonText = match ? match[1] : request;
const outputdata = JSON.parse(jsonText);
    
    
    // Return the same data as response
    return NextResponse.json(outputdata);
  } catch (error) {
    // Handle any errors
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 400 }
    );
  }
}