import ImageKit from "imagekit";
import { NextResponse } from "next/server";

export async function GET() {
  const imagekit = new ImageKit({
    publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || "",
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY || "",
    urlEndpoint: "https://ik.imagekit.io/adam28",
  });

  try {
    const result: any = await new Promise((resolve, reject) => {
      imagekit.listFiles({}, (error: any, result: any) => {
        if (error) reject(error);
        else resolve(result);
      });
    });

    // Transform the result to include full URLs
    const images = result.map((file: any) => ({
      ...file,
      url: `https://ik.imagekit.io/adam28/${file.name}`,
    }));

    return NextResponse.json(images);
  } catch (error) {
    console.error("Error fetching images:", error);
    return NextResponse.json(
      { error: "Failed to fetch images" },
      { status: 500 }
    );
  }
}
