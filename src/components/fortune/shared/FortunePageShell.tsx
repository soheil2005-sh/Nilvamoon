
import type { ReactNode } from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/home/Footer";
import FortuneBreadcrumb from "./FortuneBreadcrumb";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type FortunePageShellProps = {
  children: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
};

export default function FortunePageShell({
  children,
  breadcrumbs = [],
}: FortunePageShellProps) {
  return (
    <>
      <Header />

      <main className="min-h-screen">
        <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-10 sm:px-8">
          {breadcrumbs.length > 0 && (
            <FortuneBreadcrumb items={breadcrumbs} />
          )}

          {children}
        </div>
      </main>

      <Footer />
    </>
  );
}
