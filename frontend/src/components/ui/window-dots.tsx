/** The three window buttons of a desktop browser, in palette red, gold and blue. Decorative. */
function WindowDots() {
  return (
    <span aria-hidden className="flex shrink-0 gap-2">
      <i className="block size-3 rounded-full bg-danger" />
      <i className="block size-3 rounded-full bg-brand" />
      <i className="block size-3 rounded-full bg-action-blue" />
    </span>
  );
}

export { WindowDots };
