import Head from 'next/head';
import { useApiItems } from '@/hooks/use-api-items';

interface LCPPreloadProps {
  currentPage: number;
}

export function LCPPreload({ currentPage }: LCPPreloadProps) {
  const { data: items = [] } = useApiItems();

  if (items.length === 0) return null;

  const firstItem = items[(currentPage - 1) * 20];

  if (!firstItem?.thumbnailUrl) return null;

  return (
    <Head>
      <link
        rel="preload"
        as="image"
        href={firstItem.thumbnailUrl}
        fetchPriority="high"
      />
    </Head>
  );
}
