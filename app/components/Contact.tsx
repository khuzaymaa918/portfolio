"use client";

export default function Contact() {
  return (
    <section className="px-8 md:px-12 py-48">

      <div className="max-w-[1400px] mx-auto">

        <h2 className="text-[clamp(4rem,10vw,8rem)] font-semibold tracking-[-0.06em] leading-[0.9]">
          Let’s work
          <br />
          <span className="text-white/40 italic">together.</span>
        </h2>

        <div className="mt-20 flex justify-between text-sm text-white/40">

          <div>
            khuzayma@email.com
          </div>

          <div className="flex gap-6">
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
            <a href="#">Phone</a>
          </div>

        </div>

      </div>
    </section>
  );
}