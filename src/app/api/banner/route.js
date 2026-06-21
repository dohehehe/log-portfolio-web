import { apiError, supabaseError } from "@/lib/banner/errors";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createSupabaseServerClient();

    const { data, error } = await supabase
      .from("banner")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return supabaseError(error, "Failed to fetch banners.");
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      web_url = null,
      img_url = null,
      click_count = null,
      info_kr = null,
      info_en = null,
    } = body;

    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("banner")
      .insert({ web_url, img_url, click_count, info_kr, info_en })
      .select()
      .single();

    if (error) {
      return supabaseError(error, "Failed to create banner.");
    }

    return Response.json(data, { status: 201 });
  } catch (error) {
    return apiError(error.message, 500);
  }
}
