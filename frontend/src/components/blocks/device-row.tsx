/** The same page on three screens — "works on every device" you can see instead of read. */
function DeviceRow() {
  const screen = "rounded-md border-2 border-navy bg-background p-1.5";
  const bar = "block h-1.5 rounded-full bg-navy";
  const block = "block rounded-sm";

  return (
    <figure className="rounded-thumbnail border border-border bg-sand px-4 py-4">
      <div aria-hidden className="flex items-end justify-center gap-4">
        <div className="w-32">
          <div className={screen}>
            <i className={`${bar} w-1/3`} />
            <div className="mt-1.5 grid grid-cols-3 gap-1">
              <i className={`${block} h-9 bg-brand`} />
              <i className={`${block} h-9 bg-blue-soft`} />
              <i className={`${block} h-9 bg-navy-300`} />
            </div>
          </div>
          <i className="mx-auto block h-1.5 w-full rounded-b-md bg-navy" />
        </div>
        <div className={`${screen} w-16`}>
          <i className={`${bar} w-1/2`} />
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            <i className={`${block} h-6 bg-brand`} />
            <i className={`${block} h-6 bg-blue-soft`} />
            <i className={`${block} col-span-2 h-6 bg-navy-300`} />
          </div>
        </div>
        <div className={`${screen} w-9 rounded-lg`}>
          <i className={`${bar} w-2/3`} />
          <div className="mt-1.5 grid gap-1">
            <i className={`${block} h-4 bg-brand`} />
            <i className={`${block} h-4 bg-blue-soft`} />
            <i className={`${block} h-4 bg-navy-300`} />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center font-heading text-sm font-bold text-foreground">كمبيوتر، تابلت، وموبايل</figcaption>
    </figure>
  );
}

export { DeviceRow };
