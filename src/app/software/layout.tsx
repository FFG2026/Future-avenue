import { InterestProvider } from "@/components/software/InterestModal";

export default function SoftwareLayout({ children }: LayoutProps<"/software">) {
  return <InterestProvider>{children}</InterestProvider>;
}
