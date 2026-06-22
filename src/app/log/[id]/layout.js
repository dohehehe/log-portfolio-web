import { createPageMetadata } from "@/lib/metadata/site";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function formatDisplayDate(workLog) {
  if (workLog.date) {
    return workLog.date;
  }

  return new Date(workLog.created_at).toISOString().slice(0, 10);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const supabase = createSupabaseServerClient();

  const { data } = await supabase
    .from("work_log")
    .select("date, created_at")
    .eq("id", id)
    .single();

  if (!data) {
    return createPageMetadata({
      title: "NOTE",
      path: `/log/${id}`,
    });
  }

  const title = `NOTE : ${formatDisplayDate(data)}`;

  return createPageMetadata({
    title,
    path: `/log/${id}`,
  });
}

export default function LogDetailLayout({ children }) {
  return (
    < >
      {children}
    </>
  );
}
