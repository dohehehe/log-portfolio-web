import { createSupabaseServerClient } from "@/lib/supabase/server";
import { apiError, supabaseError } from "@/lib/workLog/errors";

export async function GET(request) {
  try {
    const supabase = createSupabaseServerClient();
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    const limitParam = searchParams.get("limit");
    const offsetParam = searchParams.get("offset") ?? "0";

    let query = supabase
      .from("work_log")
      .select("*")
      .order("created_at", { ascending: false });

    if (date) {
      query = query.eq("date", date);
    }

    if (limitParam) {
      const limit = Number(limitParam);
      const offset = Number(offsetParam);

      if (!Number.isFinite(limit) || limit <= 0) {
        return apiError("limit must be a positive number.", 400);
      }

      if (!Number.isFinite(offset) || offset < 0) {
        return apiError("offset must be a non-negative number.", 400);
      }

      query = query.range(offset, offset + limit - 1);
    }

    const { data, error } = await query;

    if (error) {
      return supabaseError(error, "Failed to fetch work logs.");
    }

    if (limitParam) {
      const limit = Number(limitParam);

      return Response.json({
        items: data,
        hasMore: data.length === limit,
      });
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
