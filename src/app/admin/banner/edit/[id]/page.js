import { isAdminUser } from "@/lib/auth/constants";
import { createSupabaseAuthServerClient } from "@/lib/supabase/server";
import AccessDenied from "@/components/admin/AccessDenied";
import BannerEditForm from "@/components/admin/BannerEditForm";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = {
  title: "Edit banner | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminBannerEditPage({ params }) {
  const { id } = await params;
  const supabase = await createSupabaseAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user && !isAdminUser(user)) {
    return <AccessDenied />;
  }

  if (isAdminUser(user)) {
    return <BannerEditForm id={id} />;
  }

  return <LoginForm />;
}
