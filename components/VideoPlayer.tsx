// Click-to-play video. preload="none": nothing is downloaded until the visitor presses play.
export default function VideoPlayer({src,poster,title,captions}:{src:string;poster?:string;title:string;captions?:string}){
  return <figure>
    <video controls preload="none" playsInline poster={poster||undefined} aria-label={title} className="w-full max-w-3xl rounded bg-ink">
      <source src={src} type="video/mp4"/>
      {captions&&<track kind="captions" src={captions} srcLang="en" label="English" default/>}
      Your browser cannot play this video. <a href={src}>Download it</a>.
    </video>
    <figcaption className="mt-2 text-base">{title}</figcaption>
  </figure>;
}
