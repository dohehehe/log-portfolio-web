import { isAdminUser } from "@/lib/auth/constants";
import { apiError, supabaseError } from "@/lib/banner/errors";
import {
  createSupabaseAuthServerClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("banner")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Banner not found.", 404);
      }

      return supabaseError(error, "Failed to fetch banner.");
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
    const { web_url, img_url, click_count, info_kr, info_en } = body;

    if (
      web_url === undefined &&
      img_url === undefined &&
      click_count === undefined &&
      info_kr === undefined &&
      info_en === undefined
    ) {
      return apiError(
        "At least one field (web_url, img_url, click_count, info_kr, or info_en) is required.",
        400,
      );
    }

    const updates = {};

    if (web_url !== undefined) {
      updates.web_url = web_url;
    }

    if (img_url !== undefined) {
      updates.img_url = img_url;
    }

    if (click_count !== undefined) {
      updates.click_count = click_count;
    }

    if (info_kr !== undefined) {
      updates.info_kr = info_kr;
    }

    if (info_en !== undefined) {
      updates.info_en = info_en;
    }

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("banner")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Banner not found.", 404);
      }

      return supabaseError(error, "Failed to update banner.");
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
      .from("banner")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return apiError("Banner not found.", 404);
      }

      return supabaseError(error, "Failed to delete banner.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}
