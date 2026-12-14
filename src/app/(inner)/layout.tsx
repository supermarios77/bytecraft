import { Shell } from "@/components/shell";

export default function InnerLayout({ children }: LayoutProps<"/">) {
  return <Shell>{children}</Shell>;
}
