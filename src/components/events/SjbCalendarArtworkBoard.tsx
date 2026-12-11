import { Eye, Image as ImageIcon, AlertCircle } from "lucide-react";
import { Button } from "@/design-system/element";
import { sjbCalendarDesign, type SjbCalendarMode, type SjbCalendarPost } from "@/lib/sjb-social-calendar";
import { useCanvaSynced } from "@/lib/use-canva-sync";

export interface SjbCalendarArtworkBoardProps {
  posts: SjbCalendarPost[];
  mode: SjbCalendarMode;
  onOpen: (id: string) => void;
}

export function SjbCalendarArtworkBoard({ posts, mode, onOpen }: SjbCalendarArtworkBoardProps) {
  const synced = useCanvaSynced(posts.map(post => (sjbCalendarDesign(post.n, mode, "1350") ?? sjbCalendarDesign(post.n, mode, "1080") ?? sjbCalendarDesign(post.n, mode, "1920"))?.id));
  if (!posts.length) return <p className="py-12 text-center text-muted-foreground">No posts match these filters.</p>;
  return <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {posts.map((post) => {
      const artwork = sjbCalendarDesign(post.n, mode, "1350") ?? sjbCalendarDesign(post.n, mode, "1080") ?? sjbCalendarDesign(post.n, mode, "1920");
      const preview = synced(artwork?.id, artwork?.previewUrl ?? null);
      return <li key={post.itemId} className="flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card">
        <Button variant="ghost" className="relative h-auto w-full rounded-none bg-muted p-0" onClick={() => onOpen(post.itemId)} aria-label={`Review ${post.title}, ${post.date ?? "undated"}`}>
          <span className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden">
            {preview ? <img src={preview} alt={`${post.title} saved artwork`} className="h-full w-full object-contain" loading="eager" /> : <span className="flex flex-col items-center gap-3 px-6 text-muted-foreground"><ImageIcon size={32} /><span className="whitespace-normal text-sm">Artwork to prepare</span></span>}
          </span>
          <span className="absolute left-3 top-3 rounded-sm bg-background px-2 py-1 text-xs font-semibold text-foreground">{post.date ? new Date(`${post.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }) : "No date yet"}</span>
        </Button>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex flex-wrap items-center gap-2 text-xs"><span className="bg-muted px-2 py-1 text-foreground">{preview ? "Saved artwork" : "No saved artwork"}</span><span className="text-muted-foreground">{post.phase} · {post.status}</span></div>
          <h3 className="text-base font-semibold leading-snug">{post.title}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{post.brief}</p>
          {post.waitingOn && <p className="flex items-start gap-2 text-sm"><AlertCircle size={16} className="mt-0.5 shrink-0" /><span>Waiting on: {post.waitingOn}</span></p>}
          <Button variant="outline" size="sm" className="mt-auto self-start" onClick={() => onOpen(post.itemId)}><Eye size={16} />Review artwork &amp; sizes</Button>
        </div>
      </li>;
    })}
  </ul>;
}