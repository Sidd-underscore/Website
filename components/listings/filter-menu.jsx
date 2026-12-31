import { Chip } from "@/components/ui/chip";
import {
  Menu,
  MenuCheckbox,
  MenuItem,
  MenuSeparator,
} from "@/components/ui/menu";

export function FilterMenu({ filter }) {
  const { label, counts, selected } = filter;
  const active = selected.length > 0;

  return (
    <Menu
      trigger={
        <Chip
          className={
            active
              ? "group border-accent bg-ink text-accent data-[state=open]:border-paper"
              : "group border-edge bg-ink text-paper hover:border-accent data-[state=open]:border-paper"
          }
        >
          {label}
          <span
            aria-hidden="true"
            className="group-data-[state=open]:rotate-180"
          >
            ▾
          </span>
        </Chip>
      }
    >
      {Object.entries(counts).map(([value, count]) => (
        <MenuCheckbox
          key={value}
          checked={selected.includes(value)}
          detail={count}
          onChange={() => filter.toggle(value)}
        >
          {value}
        </MenuCheckbox>
      ))}
      {active ? (
        <>
          <MenuSeparator />
          <MenuItem onSelect={filter.clear}>
            Clear {label.toLowerCase()}
          </MenuItem>
        </>
      ) : null}
    </Menu>
  );
}
