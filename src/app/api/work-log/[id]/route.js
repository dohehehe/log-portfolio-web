import { createSupabaseServerClient } from "@/lib/supabase/server";
import { apiError, supabaseError } from "@/lib/workLog/errors";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("work_log")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Work log not found.", 404);
      }

      return supabaseError(error, "Failed to fetch work log.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { contents, date, video_url } = body;

    if (
      contents === undefined &&
      date === undefined &&
      video_url === undefined
    ) {
      return apiError(
        "At least one field (contents, date, or video_url) is required.",
        400,
      );
    }

    const updates = {};

    if (contents !== undefined) {
      updates.contents = contents;
    }

    if (date !== undefined) {
      updates.date = date;
    }

    if (video_url !== undefined) {
      updates.video_url = video_url;
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("work_log")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Work log not found.", 404);
      }

      return supabaseError(error, "Failed to update work log.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const supabase = createSupabaseServerClient();

    const { error: commentDeleteError } = await supabase
      .from("comment")
      .delete()
      .eq("log_id", id);

    if (commentDeleteError) {
      return supabaseError(
        commentDeleteError,
        "Failed to delete related comments.",
      );
    }

    const { data, error } = await supabase
      .from("work_log")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Work log not found.", 404);
      }

      return supabaseError(error, "Failed to delete work log.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}
