import { isAdminUser } from "@/lib/auth/constants";
import { apiError, supabaseError } from "@/lib/comment/errors";
import {
  createSupabaseAuthServerClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("comment")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Comment not found.", 404);
      }

      return supabaseError(error, "Failed to fetch comment.");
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
    const { text, log_id, visible, admin } = body;

    if (
      text === undefined &&
      log_id === undefined &&
      visible === undefined &&
      admin === undefined
    ) {
      return apiError(
        "At least one field (text, log_id, visible, or admin) is required.",
        400,
      );
    }

    const updates = {};

    if (text !== undefined) {
      updates.text = text;
    }

    if (log_id !== undefined) {
      updates.log_id = log_id;
    }

    if (visible !== undefined) {
      updates.visible = visible;
    }

    if (admin !== undefined) {
      updates.admin = admin;
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("comment")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Comment not found.", 404);
      }

      return supabaseError(error, "Failed to update comment.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function DELETE(_request, { params }) {
  try {
    const authSupabase = await createSupabaseAuthServerClient();
    const {
      data: { user },
    } = await authSupabase.auth.getUser();

    if (!isAdminUser(user)) {
      return apiError("Unauthorized.", 401);
    }

    const { id } = await params;
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("comment")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Comment not found.", 404);
      }

      return supabaseError(error, "Failed to delete comment.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}
