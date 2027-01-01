import type { Project } from "../types";
import FilterSelect from "./FilterSelect";

const fields = ["sector", "service", "location"] as const;
export type Filters = Record<(typeof fields)[number], string>;
export const emptyFilters: Filters = { sector: "", service: "", location: "" };

type Props = {
  data: Project[];
  filters: Filters;
  onChange: (filters: Filters) => void;
};

export default function ProjectFilters({ data, filters, onChange }: Props) {
  return (
    <div className="mb-100 grid items-center gap-20 rounded-[24px] bg-cream-background p-20 text-16 tracking-[-0.025em] text-secondary md:grid-cols-[1fr_1fr_1fr_auto] md:gap-[4.5%] 3xl:gap-80 md:rounded-full md:pt-[18px] md:pb-[18px] md:pr-[18px] md:pl-50 xl:grid-cols-[repeat(3,minmax(0,400fr))_310fr]">
      {fields.map((field) => (
        <FilterSelect
          key={field}
          label={field.charAt(0).toUpperCase() + field.slice(1)}
          value={filters[field]}
          options={Array.from(new Set(data.flatMap((project) => field === "service" ? project.services : [project[field]])))}
          onChange={(value) => onChange({ ...filters, [field]: value })}
        />
      ))}
      <button
        type="button"
        onClick={() => onChange(emptyFilters)}
        className="cursor-pointer rounded-full bg-black text-16 leading-[1] pt-[15px] pb-[15px] px-20 xl:px-[27px] tracking-[-0.02em]  text-white uppercase transition-colors hover:bg-primary md:justify-self-end"
      >
        Clear Filter
      </button>
    </div>
  );
}
