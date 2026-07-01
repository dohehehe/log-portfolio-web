import { isAdminUser } from "@/lib/auth/constants";
import {
  createSupabaseAuthServerClient,
  createSupabaseServiceRoleClient,
} from "@/lib/supabase/server";
import { apiError, supabaseError } from "@/lib/workLog/errors";

const BUCKET = "log";

function buildStoragePath(file) {
  const extension = file.name?.includes(".")
    ? file.name.split(".").pop()
    : file.type?.split("/")[1] ?? "webp";

  return `images/${crypto.randomUUID()}.${extension}`;
}

export async function POST(request) {
  try {
    const supabase = await createSupabaseAuthServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!isAdminUser(user)) {
      return apiError("Unauthorized.", 401);
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return apiError("file is required.", 400);
    }

    const filePath = buildStoragePath(file);
    const storageSupabase = createSupabaseServiceRoleClient();

    const { error } = await storageSupabase.storage
      .from(BUCKET)
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      return supabaseError(error, "Failed to upload image.");
    }

    const { data } = storageSupabase.storage.from(BUCKET).getPublicUrl(filePath);

    return Response.json({ url: data.publicUrl });
  } catch (error) {
    return apiError(error.message, 500);
  }
}
