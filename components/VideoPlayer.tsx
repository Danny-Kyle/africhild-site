export default function VideoPlayer({
  src,
  poster,
  title,
  captions,
}: {
  src: string;
  poster?: string;
  title: string;
  captions?: string;
}) {
  return (
    <figure className="max-w-3xl">
      <div className="relative overflow-hidden rounded-lg bg-ink shadow-lg">
        <video
          controls
          preload="metadata"
          playsInline
          poster={poster || undefined}
          aria-label={title}
          className="w-full aspect-video object-contain bg-black"
        >
          <source src={encodeURI(src)} type="video/mp4" />
          {captions && (
            <track kind="captions" src={captions} srcLang="en" label="English" default />
          )}
          Your browser cannot play this video. <a href={src} className="underline text-chalk">Download it</a>.
        </video>
      </div>
      <figcaption className="mt-3 text-base text-ink/80">{title}</figcaption>
    </figure>
  );
}
