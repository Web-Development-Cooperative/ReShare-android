import { ButtonBase } from '@/shared/ui/buttons';

import { FC } from 'react';

type ActionButton = {
	id: number;
	color: Parameters<typeof ButtonBase>[0]['color'];
	text: string;
	onPress: () => void;
};
type AdActionsProps = {
	buttons: ActionButton[];
	isEdit: boolean;
	isSaving: boolean;
	onSave: () => void;
	onCancel: () => void;
};
type IAdActions = FC<AdActionsProps>;

export { IAdActions, ActionButton };
