import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { FaChevronDown } from "react-icons/fa";

const relations = [
  "Father",
  "Mother",
  "Brother",
  "Sister",
  "Grandfather",
  "Grandmother",
  "Uncle",
  "Aunt",
  "Cousin",
  "Friend",
];

export default function Dropdown({ value, onChange }) {
  return (
    <Menu as="div" className="relative w-full mb-4">
      <MenuButton className="inline-flex w-full justify-between items-center rounded-md bg-sky-200 px-3 py-2 text-sm font-semibold text-black hover:bg-sky-200/80">
        {value || "Select Relation"}
        <FaChevronDown className="size-4 text-gray-700" />
      </MenuButton>

<MenuItems
  className="absolute bottom-full mb-2 z-10 w-full origin-bottom rounded-md bg-gray-800 shadow-lg"
>
  <div className="py-1">
    {relations.map((rel) => (
      <MenuItem key={rel}>
        {({ active }) => (
          <button
            type="button"
            onClick={() => onChange(rel)}
            className={`block w-full text-left px-4 py-2 text-sm ${
              active ? "bg-white/10 text-white" : "text-gray-300"
            }`}
          >
            {rel}
          </button>
        )}
      </MenuItem>
    ))}
  </div>
</MenuItems>

    </Menu>
  );
}
