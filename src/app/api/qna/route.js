import { apiError, supabaseError } from "@/lib/qna/errors";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("qna")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return supabaseError(error, "Failed to fetch qna.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { text } = body;

    if (!text) {
      return apiError("text is required.", 400);
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("qna")
      .insert({ text })
      .select()
      .single();

    if (error) {
      return supabaseError(error, "Failed to create qna.");
    }

    return Response.json(data, { status: 201 });
  } catch (error) {
    return apiError(error.message, 500);
  }
}
