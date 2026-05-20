import { View } from 'react-native';

import { ButtonBase } from '@/shared/ui/buttons';
import { UIText14SB } from '@/shared/ui/paragraphs';

import { styles } from './AdActions.styles';

import type { IAdActions } from './AdActions.types';

export const AdActions: IAdActions = ({
	buttons,
	isEdit,
	isSaving,
	onSave,
	onCancel,
}) => {
	return (
		<View style={styles.actionsRow}>
			{isEdit ? (
				<>
					<ButtonBase
						color="brand"
						style={styles.actionBtn}
						onPress={onSave}
						disabled={isSaving}
					>
						<UIText14SB style={{ color: '#fff' }}>
							{isSaving ? 'Сохранение...' : 'Сохранить'}
						</UIText14SB>
					</ButtonBase>
					<ButtonBase
						color="shaded"
						style={styles.actionBtn}
						onPress={onCancel}
					>
						<UIText14SB>Отмена</UIText14SB>
					</ButtonBase>
				</>
			) : (
				buttons.map((btn) => (
					<ButtonBase
						key={btn.id}
						color={btn.color}
						style={styles.actionBtn}
						onPress={btn.onPress}
					>
						<UIText14SB
							style={
								btn.color === 'brand'
									? { color: '#fff' }
									: undefined
							}
						>
							{btn.text}
						</UIText14SB>
					</ButtonBase>
				))
			)}
		</View>
	);
};
