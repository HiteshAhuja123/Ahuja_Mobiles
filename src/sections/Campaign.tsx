import { ReelPlayer } from "@/components/ReelPlayer";
import { Reveal, RevealText } from "@/components/Motion";

export function Campaign() {
  return (
    <section id="campaign" className="bg-paper py-24 lg:py-36" aria-label="Our campaign reel">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal><p className="t-eyebrow mb-5">Our campaign</p></Reveal>
          <RevealText className="t-h2 text-slate" text="See AHUJA in motion." />
          <Reveal delay={0.2}>
            <p className="t-lead mt-6 max-w-md">
              Our campaign reel, straight from the shop. Tap play to watch. It plays with sound.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-6">
          <ReelPlayer
            src="/videos/shop/campaign-reel.mp4"
            poster="/videos/shop/campaign-poster.jpg"
            title="AHUJA MOBILES campaign reel"
          />
        </Reveal>
      </div>
    </section>
  );
}
