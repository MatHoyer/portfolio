/** Shell of the text pages: a big title above one column of text. */
export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[110rem] flex-1 px-5 pt-10 pb-24 sm:px-10 sm:pt-16">
      <h1 className="text-[clamp(3rem,9vw,7rem)] leading-none font-bold tracking-[-0.045em] text-balance">
        {title}
      </h1>
      <div className="mt-10 flex max-w-[60ch] flex-col gap-5 text-xl leading-normal">{children}</div>
    </main>
  );
}
