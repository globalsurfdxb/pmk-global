import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

export default function FilterSelect({ label, value, options, onChange }: Props) {
  const id = useId();
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const choices = ["", ...options];
  const selected = Math.max(0, choices.indexOf(value));
  const open = active !== null;

  useEffect(() => {
    if (active !== null) {
      list.current?.children[active]?.scrollIntoView({ block: "nearest" });
    }
  }, [active]);

  function choose(index: number) {
    onChange(choices[index]);
    setActive(null);
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const last = choices.length - 1;
    switch (event.key) {
      case "ArrowDown":
        setActive(Math.min(last, (active ?? selected) + 1));
        break;
      case "ArrowUp":
        setActive(Math.max(0, (active ?? selected) - 1));
        break;
      case "Home":
        setActive(0);
        break;
      case "End":
        setActive(last);
        break;
      case "Escape":
        setActive(null);
        break;
      case "Enter":
      case " ":
        if (active === null) setActive(selected);
        else choose(active);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <div className="relative min-w-0">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onKeyDown={handleKey}
        onBlur={() => setActive(null)}
        onClick={(event) => {
          event.currentTarget.focus();
          setActive(open ? null : selected);
        }}
        className="group flex h-[41px] w-full cursor-pointer items-center justify-between gap-3 border-b border-border-color text-left transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary aria-expanded:border-primary"
      >
        <span className="truncate">{value || label}</span>
        <span aria-hidden className="mr-[3px] size-[10px] shrink-0 -translate-y-[2px] rotate-45 border-r-2 border-b-2 transition-transform group-aria-expanded:translate-y-[2px] group-aria-expanded:rotate-225 group-aria-expanded:text-primary motion-reduce:transition-none" />
      </button>
      <ul
        ref={list}
        id={id}
        hidden={!open}
        role="listbox"
        aria-label={label}
        data-lenis-prevent
        onMouseDown={(event) => event.preventDefault()}
        className="absolute top-full left-0 z-30 mt-2 max-h-[min(18rem,45dvh)] w-full overflow-y-auto rounded-2xl border border-border-color/60 bg-white p-2 shadow-[0_12px_36px_rgba(45,20,20,0.12)] motion-safe:transition-[opacity,translate] motion-safe:duration-200 starting:-translate-y-1 starting:opacity-0"
      >
        {choices.map((option, index) => (
          <li
            key={option}
            id={`${id}-${index}`}
            role="option"
            aria-selected={option === value}
            data-active={index === active}
            onMouseMove={() => setActive(index)}
            onClick={() => choose(index)}
            className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 transition-colors aria-selected:text-primary data-[active=true]:bg-cream-background"
          >
            {option || `All ${label.toLowerCase()}s`}
            {option === value && (
              <span aria-hidden className="h-3 w-1.5 shrink-0 -translate-y-px rotate-45 border-r-2 border-b-2" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
