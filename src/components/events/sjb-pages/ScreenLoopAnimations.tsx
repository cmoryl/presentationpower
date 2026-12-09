import { useSessionUser } from "@/hooks/use-session-user";
import { useRef, useState } from "react";
import { Download, ExternalLink, Maximize, Pause, Play } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_SCREEN_LOOPS, type SjbScreenLoop } from "@/lib/sjb-screen-loops";
import { SJB_BAR_TAKEOVERS } from "@/lib/sjb-bar-takeovers";

export function ScreenLoopAnimations() {
  return <section aria-labelledby="screen-loop-animations-heading" className="mt-6 space-y-6">
    <h4 id="screen-loop-animations-heading" className="text-xl font-semibold">Saved screen-loop animations</h4>
    <p className="text-sm text-muted-foreground">December 4 Canva snapshots. Muted lightweight playback copies; downloads retain the exported resolution and original video/audio streams, with metadata removed. The supplied 3840 × 960 / 1920 × 70 screen brief differs from these export sizes; vendor delivery, seamlessness and synchronized playback still need confirmation.</p>
    {SJB_SCREEN_LOOPS.map((animation) => <ScreenLoopPlayer key={animation.id} animation={animation} />)}
  </section>;
}

export function BarTakeoverVideos() {
  return <section id="bar-takeovers" aria-labelledby="bar-takeovers-heading" className="mt-6 scroll-mt-32 space-y-6">
    <h4 id="bar-takeovers-heading" className="text-xl font-semibold">Bar takeover videos</h4>
    <p className="text-sm text-muted-foreground">Supplied video files, kept separate from the finished campaign artwork. Muted playback copies; downloads keep the supplied resolution and streams with hidden metadata removed. No live Canva source was found for these, so none is linked; venue screen sizes and synchronized playback still need confirmation.</p>
    {SJB_BAR_TAKEOVERS.map((animation) => <ScreenLoopPlayer key={animation.id} animation={animation} />)}
  </section>;
}

function ScreenLoopPlayer({ animation }: { animation: SjbScreenLoop }) {
  const userId = useSessionUser();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function download() {
    setSaving(true); setError(null);
    try {
      const response = await fetch(animation.video);
      if (!response.ok) throw new Error("Download unavailable");
      const url = URL.createObjectURL(await response.blob());
      const anchor = document.createElement("a");
      anchor.href = url; anchor.download = animation.download;
      document.body.append(anchor); anchor.click(); anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { setError("Video download unavailable. Please try again."); }
    finally { setSaving(false); }
  }
  return <article className="space-y-3 border-b border-border pb-6">
    <h5 className="text-lg font-semibold">{animation.label}</h5>
    <p className="text-sm text-muted-foreground">Export: {animation.width} × {animation.height} px · {animation.seconds} s · {animation.fps} fps</p>
    {animation.artistApprovalRequired && <p className="text-sm font-medium">EGC, Corp. approval required before promotion; approval is not recorded.</p>}
    <video ref={video} src={animation.preview} poster={animation.poster} width={animation.width} height={animation.height} muted loop playsInline preload="none" aria-label={animation.label} className={`w-full rounded-md bg-muted object-contain ${animation.strip ? "aspect-[1920/70]" : animation.width / animation.height < 3.5 ? "aspect-[1920/630]" : "aspect-[4/1]"}`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setError("Animation could not load. Please try refreshing.")} />
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="icon" aria-label={`${playing ? "Pause" : "Play"} ${animation.label}`} title={playing ? "Pause animation" : "Play animation"} onClick={() => {
        if (playing) video.current?.pause();
        else void video.current?.play().catch(() => setError("Playback could not start. Please try again."));
      }}>{playing ? <Pause aria-hidden /> : <Play aria-hidden />}</Button>
      <Button variant="outline" size="icon" aria-label={`Enlarge ${animation.label}`} title="Full-screen playback" onClick={() => { void video.current?.requestFullscreen().catch(() => setError("Full-screen playback is unavailable in this browser.")); }}><Maximize aria-hidden /></Button>
      <Button variant="outline" size="sm" disabled={saving} onClick={download}><Download aria-hidden />{saving ? "Downloading…" : "Download export · MP4"}</Button>
      {userId && animation.canvaUrl && <Button asChild variant="outline" size="sm"><a href={animation.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open in Canva</a></Button>}
    </div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </article>;
}