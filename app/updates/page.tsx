import { PageHead, Sec } from "@/components/ui";
import { UPDATES } from "@/lib/content";
import { MEDIA, GALLERY } from "@/lib/media";
import Carousel from "@/components/Carousel";
import VideoPlayer from "@/components/VideoPlayer";


export const metadata = { title: "Updates" };


export default function P() {

  const v = MEDIA.updateVideo;
  const empty = !UPDATES.length && !v.src && !GALLERY.length;
  
  return (
    <>
      <PageHead title="Updates" lead="News and articles from the programme."/>
      {v.src && (
        <Sec>
          <h2 className="mb-4 text-2xl font-bold">Featured video</h2>
          <VideoPlayer
            src={v.src}
            poster={v.poster}
            title={v.title || "AfriChild programme video"}
            captions={v.captions}
          />
        </Sec>
      )}
      {GALLERY.length > 0 && (
        <Sec tint>
          <h2 className="mb-4 text-2xl font-bold">Photo gallery</h2>
          <Carousel images={GALLERY} label="Programme photos" />
        </Sec>
      )}
      {(empty || UPDATES.length > 0) && (
        <Sec>
          {empty ? (
            <p>
              No updates yet. We will post news here as the first school
              programmes begin.
            </p>
          ) : (
            UPDATES.map((u) => (
              <article key={u.title} className="mb-8">
                <h2 className="text-2xl font-bold">{u.title}</h2>
                <time className="text-base">{u.date}</time>
                <p className="mt-2 max-w-3xl">{u.body}</p>
              </article>
            ))
          )}
        </Sec>
      )}
    </>
  );
}
