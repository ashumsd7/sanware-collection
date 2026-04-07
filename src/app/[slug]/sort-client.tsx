"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SortSelect } from "@/components/ui";
import type { CategorySortKey } from "@/data/siteData";

export function SortClient({
  current,
  slug,
}: {
  current: CategorySortKey;
  slug: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const onChange = React.useCallback(
    (v: CategorySortKey) => {
      const sp = new URLSearchParams(searchParams?.toString());
      sp.set("sort", v);
      router.push(`/${slug}?${sp.toString()}`);
    },
    [router, searchParams, slug],
  );

  return <SortSelect value={current} onChange={onChange} />;
}

