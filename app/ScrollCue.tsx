import { CaretDown } from "@phosphor-icons/react/dist/ssr";

export function ScrollCue({ target }: { target: string }) {
  return (
    <a
      className="scrollCue"
      href={`#${target}`}
      aria-label="View more content below"
    >
      <CaretDown aria-hidden="true" size={14} weight="light" />
    </a>
  );
}
