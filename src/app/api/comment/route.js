import { isAdminUser } from "@/lib/auth/constants";
import { apiError, supabaseError } from "@/lib/comment/errors";
import {
  createSupabaseAuthServerClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";

export async function GET(request) {
  try {
    const supabase = createSupabaseServerClient();
    const { searchParams } = new URL(request.url);
    const logId = searchParams.get("log_id");
    const visible = searchParams.get("visible");

    let query = supabase
      .from("comment")
      .select("*")
      .order("created_at", { ascending: false });

    if (logId) {
      query = query.eq("log_id", logId);
    }

    if (visible !== null && visible !== "") {
      query = query.eq("visible", visible === "true");
    }

    const { data, error } = await query;

    if (error) {
      return supabaseError(error, "Failed to fetch comments.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { text, log_id, visible = true } = body;

    if (!text) {
      return apiError("text is required.", 400);
    }

    if (!log_id) {
      return apiError("log_id is required.", 400);
    }

    const authSupabase = await createSupabaseAuthServerClient();
    const {
      data: { user },
    } = await authSupabase.auth.getUser();
    const admin = isAdminUser(user);

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("comment")
      .insert({ text, log_id, visible, admin })
      .select()
      .single();

    if (error) {
      return supabaseError(error, "Failed to create comment.");
    }

    return Response.json(data, { status: 201 });
  } catch (error) {
    return apiError(error.message, 500);
  }
}
