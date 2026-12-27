"use client";

import { cn } from "@/lib/utils";
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";

type ActiveLinkProps = {
    children: React.ReactNode;
} & LinkProps;

export function ActiveLink({
    href,
    children,
    ...props
}: ActiveLinkProps) {
    const linkPath = typeof href === "string" ? href : href.pathname;
    const pathname = usePathname();
    const isCurrentPath = pathname === linkPath || pathname?.startsWith(`${linkPath}/`);

    return (
        <Link href={href} className={cn("text-action-sm transition-colors hover:text-blue-200", isCurrentPath ? "text-blue-200" : "text-gray-100")} {...props}>
            {children}
        </Link>
    );
}