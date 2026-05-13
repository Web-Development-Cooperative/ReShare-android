import type { ActionButton, EditForm } from '@/shared/ui/others';

type SettingsButtonsType = ActionButton[];

type EditFormData = EditForm;

type EditFormErrors = Partial<Record<keyof EditFormData, string>>;

export type { EditFormData, EditFormErrors, SettingsButtonsType };
