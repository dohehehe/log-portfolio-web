import { isAdminUser } from "@/lib/auth/constants";
import { apiError, supabaseError } from "@/lib/qna/errors";
import {
  createSupabaseAuthServerClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("qna")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Qna not found.", 404);
      }

      return supabaseError(error, "Failed to fetch qna.");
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
    const { text } = body;

    if (text === undefined) {
      return apiError("text is required.", 400);
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("qna")
      .update({ text })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Qna not found.", 404);
      }

      return supabaseError(error, "Failed to update qna.");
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
      .from("qna")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Qna not found.", 404);
      }

      return supabaseError(error, "Failed to delete qna.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}
