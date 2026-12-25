"use client";

import { SidebarHeader } from "@/components/ui/sidebar";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import Image from "next/image";

interface AppSidebarHeaderProps {
  showContent: boolean;
}

export default function AppSidebarHeader({
  showContent,
}: AppSidebarHeaderProps) {
  return (
    <SidebarHeader className="px-5 pt-5 pb-8">
      <Link
        href="/"
        className={cn(
          "flex h-12 items-center",
          !showContent ? "justify-center" : "justify-start",
        )}
      >
        {showContent ? (
          <>
            <Image
              className="h-10 w-auto object-contain dark:hidden"
              src="/images/logo/main-logo.svg"
              alt="RISE"
              width={150}
              height={40}
              priority
            />

            <Image
              className="hidden h-10 w-auto object-contain dark:block"
              src="/images/logo/logo-dark.svg"
              alt="RISE"
              width={150}
              height={40}
              priority
            />
          </>
        ) : (
          <>
            <Image
              className="h-10 w-10 shrink-0 object-cover object-left dark:hidden"
              src="/images/logo/mark-rise.svg"
              alt="RISE"
              width={40}
              height={40}
              priority
            />

            <Image
              className="hidden h-10 w-10 shrink-0 object-cover object-left dark:block"
              src="/images/logo/logo-dark.svg"
              alt="RISE"
              width={40}
              height={40}
              priority
            />
          </>
        )}
      </Link>
    </SidebarHeader>
  );
}