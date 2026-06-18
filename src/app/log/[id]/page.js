import WorkLogViewer from "@/components/workLog/WorkLogViewer";

export default async function LogPage({ params }) {
  const { id } = await params;

  return <WorkLogViewer id={id} />;
}
