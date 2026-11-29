import { notFound } from "next/navigation";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { notFoundMeta, pageMeta, staticIds } from "@/lib/meta";
import { updates } from "@/data/collections";

export const dynamicParams = false;
export const generateStaticParams = () => staticIds(updates);

export async function generateMetadata({ params }) {
  const { id } = await params;
  const u = updates.find((x) => x.id === id);
  return u ? pageMeta({ title: u.title, description: u.description.slice(0, 160), path: `/update/${u.id}/`, image: u.image }) : notFoundMeta;
}

export default async function Update({ params }) {
  const { id } = await params;
  const u = updates.find((x) => x.id === id);
  if (!u) notFound();
  return (
    <div className="wrap">
      <p><Link href="/update/">← All updates</Link></p>
      <PostCard post={u} base="/update/" full />
    </div>
  );
}
