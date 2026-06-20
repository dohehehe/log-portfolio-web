import { createSupabaseServerClient } from "@/lib/supabase/server";
import { apiError, supabaseError } from "@/lib/workLog/errors";

export async function GET(request) {
  try {
    const supabase = createSupabaseServerClient();
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");

    let query = supabase
      .from("work_log")
      .select("*")
      .order("created_at", { ascending: false });

    if (date) {
      query = query.eq("date", date);
    }

    const { data, error } = await query;

    if (error) {
      return supabaseError(error, "Failed to fetch work logs.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { contents, date = null, video_url = null } = body;

    if (contents === undefined || contents === null) {
      return apiError("contents is required.", 400);
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("work_log")
      .insert({ contents, date, video_url })
      .select()
      .single();

    if (error) {
      return supabaseError(error, "Failed to create work log.");
    }

    return Response.json(data, { status: 201 });
  } catch (error) {
    return apiError(error.message, 500);
  }
}
