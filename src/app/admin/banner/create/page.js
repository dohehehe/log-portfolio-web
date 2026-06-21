import { isAdminUser } from "@/lib/auth/constants";
import { createSupabaseAuthServerClient } from "@/lib/supabase/server";
import AccessDenied from "@/components/admin/AccessDenied";
import BannerCreateForm from "@/components/admin/BannerCreateForm";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Create banner | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminBannerCreatePage() {
  const supabase = await createSupabaseAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user && !isAdminUser(user)) {
    return <AccessDenied />;
  }

  if (isAdminUser(user)) {
    return <BannerCreateForm />;
  }

  return <LoginForm />;
}
