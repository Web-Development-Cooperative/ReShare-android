export type DropdownOption = {
	value: string | number;
	label: string;
	bgColor?: string;
	textColor?: string;
};

export interface DropdownProps {
	options: DropdownOption[];
	multiple?: boolean;
	value?: string | number | (string | number)[];
	onChange?: (val: string) => void;
	placeholder?: string;
	disabled?: boolean;
}
