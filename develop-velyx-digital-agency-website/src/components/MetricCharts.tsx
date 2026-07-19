import { Reveal } from "@/components/Reveal";
import { BlurText } from "@/components/BlurText";
import { stats } from "@/lib/site-data";

export function MetricCharts() {
  const bars = [72, 86, 64, 95, 78, 100, 91];
  const donut = ["Web", "SEO", "GMB", "UI/UX"];

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="glass transition-lux rounded-[24px] p-6 hover:border-[#a78b71]/40">
                <p className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">{stat.label}</p>
                <p className="mt-3 text-4xl font-bold text-white">
                  {stat.value}<span className="text-[#a78b71]">{stat.suffix}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_.75fr]">
          <Reveal>
            <div className="glass gold-glow rounded-[32px] p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#a78b71]">Growth dashboard</p>
                  <BlurText as="h2" text="Monthly visibility lift" className="mt-2 font-serif text-3xl font-bold italic text-white" />
                </div>
                <p className="text-sm text-neutral-500">Sample performance visualization</p>
              </div>
              <div className="mt-8 flex h-72 items-end gap-3 rounded-3xl bg-black/50 p-4 sm:gap-5 sm:p-6">
                {bars.map((height, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-3">
                    <div className="relative flex h-56 w-full items-end overflow-hidden rounded-full bg-white/5">
                      <div
                        className="w-full rounded-full bg-gradient-to-t from-[#8a6f57] via-[#a78b71] to-[#e8d5b7] shadow-[0_0_35px_rgba(167,139,113,.35)]"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <span className="text-xs text-neutral-600">M{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass rounded-[32px] p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#c9b8a0]">Service mix</p>
              <div className="mx-auto mt-8 grid aspect-square max-w-72 place-items-center rounded-full bg-[conic-gradient(from_120deg,#e8d5b7_0_32%,#a78b71_32%_58%,#8a6f57_58%_82%,#c9b8a0_82%_100%)] p-8 shadow-[0_0_70px_rgba(167,139,113,.25)]">
                <div className="grid h-full w-full place-items-center rounded-full bg-[#0a0a0a] text-center">
                  <div>
                    <p className="font-serif text-5xl font-bold italic text-white">360°</p>
                    <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Digital growth</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 grid gap-3">
                {donut.map((item, index) => (
                  <div key={item} className="glass flex items-center justify-between rounded-2xl px-4 py-3 text-sm">
                    <span className="font-semibold text-white">{item}</span>
                    <span className="text-[#a78b71]">Q{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
