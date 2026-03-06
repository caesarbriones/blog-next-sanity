import { NextRequest, NextResponse } from "next/server";
import { client } from "@/lib/sanity";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    
    // Incrementar el contador de likes para el post con el slug especificado
    const result = await client
      .patch({
        query: `*[_type == "post" && slug.current == $slug][0]`,
        params: { slug }
      })
      .inc({ likes: 1 })
      .commit();

    return NextResponse.json({ 
      success: true, 
      likes: result.likes 
    });
  } catch (error) {
    console.error("Error incrementing likes:", error);
    return NextResponse.json(
      { error: "Failed to increment likes" },
      { status: 500 }
    );
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const resolvedParams = await params;
    const slug = resolvedParams.slug;
    
    // Obtener el número actual de likes
    const result = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0].likes`,
      { slug }
    );

    return NextResponse.json({ 
      likes: result || 0 
    });
  } catch (error) {
    console.error("Error fetching likes:", error);
    return NextResponse.json(
      { error: "Failed to fetch likes" },
      { status: 500 }
    );
  }
}
