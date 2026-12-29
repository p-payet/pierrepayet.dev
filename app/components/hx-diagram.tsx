import { Fragment } from 'react';
import { getTranslations } from 'next-intl/server';

const lines = [
  ['spec', 'slices', 'implement'],
  ['evaluate', 'ship', 'close'],
];

/** The steps of hx, as a tile of the size of a project preview. One image for assistive technology. */
export async function HxDiagram() {
  const t = await getTranslations('home.projects.hx');

  return (
    <div
      role="img"
      aria-label={t('diagram')}
      className="flex aspect-[1200/630] w-full flex-col items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-1 py-2 text-[11px] leading-[1.4] font-medium"
    >
      {lines.map((steps, line) => (
        <div key={line} className="flex items-center justify-center gap-[5px]">
          {steps.map((step, index) => {
            const isLast =
              line === lines.length - 1 && index === steps.length - 1;

            return (
              <Fragment key={step}>
                <span className="rounded-md border border-slate-600 px-1.5 py-1 font-mono text-white">
                  {step}
                </span>
                {/* Outside the monospace text: the arrow is drawn in Saans. */}
                {!isLast && (
                  <span className="leading-none text-slate-400">→</span>
                )}
              </Fragment>
            );
          })}
        </div>
      ))}
      {/* The tighter tracking fits the caption in the 248px tile of two cards side by side at their
          narrowest, with nothing to spare.
          A system font draws the `↺`: where it is wider, `nowrap` lets the line use the padding. */}
      <span className="mt-1 text-center font-mono tracking-tighter whitespace-nowrap text-slate-400">
        {t('caption')}
      </span>
    </div>
  );
}
