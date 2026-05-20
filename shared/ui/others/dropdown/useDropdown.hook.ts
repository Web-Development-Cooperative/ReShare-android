import { useState } from 'react';
import type { DropdownOption } from './Dropdown.types';

type Params = {
	options: DropdownOption[];
	multiple?: boolean;
	value?: string | number | (string | number)[];
	onChange?: (val: string) => void;
	disabled?: boolean;
};

const toArray = (v?: unknown): (string | number)[] =>
	v == null
		? []
		: Array.isArray(v)
			? (v as (string | number)[])
			: [v as string | number];

const useDropdown = ({
	options,
	multiple = false,
	value,
	onChange,
	disabled = false,
}: Params) => {
	const [open, setOpen] = useState(false);
	const selected = toArray(value);

	const toggleOption = (opt: DropdownOption) => {
		if (disabled) return;
		const exists = selected.includes(opt.value);
		let next: string[];
		if (multiple) {
			next = exists
				? selected.filter((v) => v !== opt.value).map(String)
				: [...selected, opt.value].map(String);
		} else {
			next = exists ? [] : [opt.value.toString()];
		}
		onChange?.(next[0] ?? '');
		setOpen(false);
	};

	const renderValueText = () => {
		if (selected.length === 0) return '';
		if (multiple) {
			return selected
				.map((v) => options.find((o) => o.value === v)?.label)
				.filter(Boolean)
				.join(', ');
		}
		return options.find((o) => o.value === selected[0])?.label ?? '';
	};

	const optionsWithId = options.map((o) => ({ ...o, id: o.value }));

	return {
		open,
		setOpen,
		selected,
		toggleOption,
		renderValueText,
		optionsWithId,
	};
};

export { useDropdown };
