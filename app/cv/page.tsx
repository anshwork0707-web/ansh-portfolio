import { redirect } from "next/navigation";
import { resume } from "@/content/resume";

export default function CVPage() {
  redirect(resume.downloadUrl ?? "/#resume");
}
