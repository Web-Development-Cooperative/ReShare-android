import { Ionicons } from '@expo/vector-icons';
import {
	Image,
	ScrollView,
	StatusBar,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BASE, COLOR_BG } from '@/shared/assets/styles/color.styles';
import { ButtonBase } from '@/shared/ui/buttons';
import { InputBase, TextareaBase } from '@/shared/ui/inputs';
import { Avatar, Dropdown, Rating, UniList } from '@/shared/ui/others';
import {
	Heading24,
	UIText12Reg,
	UIText14Medium,
	UIText14Reg,
	UIText14SB,
} from '@/shared/ui/paragraphs';

import { useAdPage } from '../lib/useAdPage';
import {
	FALLBACK_DATE,
	FALLBACK_DESCRIPTION,
	FALLBACK_FIO,
	FALLBACK_LOCATION,
	FALLBACK_RATING,
	FALLBACK_TITLE,
	FALLBACK_TRANS_METHOD,
	FALLBACK_VIEWS,
} from '../model/adPage.consts';

import { styles } from './AdPage.styles';

const TRANSFER_METHOD_OPTIONS = [
	{ label: 'Лично', value: 'InPerson' },
	{ label: 'Доставка', value: 'Delivery' },
	{ label: 'Оба варианта', value: 'Both' },
];

const AdPage = () => {
	const {
		ad: data,
		donor,
		settingsButtons,
		allMetrics,
		mainPhoto,
		otherPhotos,
		tags,
		router,
		isEditMode,
		editForm,
		editErrors,
		isSaving,
		handleEditFormChange,
		handleSaveEdit,
		handleCancelEdit,
	} = useAdPage();

	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar
				barStyle="dark-content"
				backgroundColor={COLOR_BG['bg-default']}
			/>

			{/* Header */}
			<View style={styles.header}>
				<TouchableOpacity onPress={() => router.back()}>
					<Ionicons name="arrow-back" size={24} color="#000" />
				</TouchableOpacity>
				<View style={styles.headerRight}>
					<ButtonBase color="outline" style={styles.headerBtn}>
						<Ionicons name="share-outline" size={16} color="#000" />
						<UIText14SB>Поделиться</UIText14SB>
					</ButtonBase>
					<ButtonBase color="outline" style={styles.headerBtn}>
						<Ionicons name="heart-outline" size={16} color="#000" />
						<UIText14SB>В избранное</UIText14SB>
					</ButtonBase>
				</View>
			</View>

			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.scrollContent}
				showsVerticalScrollIndicator={false}
			>
				{/* Main photo */}
				<Image
					source={{ uri: mainPhoto }}
					style={styles.mainPhoto}
					resizeMode="cover"
				/>

				{/* Mini photos strip */}
				{otherPhotos.length > 0 && (
					<ScrollView
						horizontal
						showsHorizontalScrollIndicator={false}
						contentContainerStyle={styles.photoStrip}
					>
						<UniList
							style={{ flexDirection: 'row', gap: 8 }}
							items={otherPhotos}
							renderItem={(item) => (
								<Image
									source={{ uri: item.url }}
									style={styles.miniPhoto}
									resizeMode="cover"
								/>
							)}
						/>
					</ScrollView>
				)}

				{/* Eco block */}
				<View style={styles.ecoBlock}>
					<View style={styles.ecoHeader}>
						<View style={styles.ecoIconWrapper}>
							<Ionicons
								name="leaf"
								size={20}
								color={COLOR_BASE['green-600']}
							/>
						</View>
						<View style={styles.ecoHeaderTexts}>
							<Text style={styles.ecoTitle}>
								Экологический эффект
							</Text>
							<Text style={styles.ecoSubtitle}>
								Примерный расчет
							</Text>
						</View>
					</View>
					<View style={styles.ecoMetrics}>
						{allMetrics.map((m) => (
							<View key={m.id} style={styles.metricItem}>
								<Heading24
									style={{ color: COLOR_BASE['green-600'] }}
								>
									{m.value} {m.title}
								</Heading24>
								<Text style={styles.metricDesc}>
									{m.description}
								</Text>
							</View>
						))}
					</View>
				</View>

				{/* Main card */}
				<View style={styles.card}>
					{isEditMode ? (
						<>
							{/* Edit form */}
							<InputBase
								textLabel="Название"
								value={editForm.title}
								onChangeText={(v) =>
									handleEditFormChange('title', v)
								}
								stateStyle={
									editErrors.title ? 'error' : 'default'
								}
								helper={editErrors.title}
							/>
							<TextareaBase
								textLabel="Описание"
								value={editForm.description}
								onChangeText={(v) =>
									handleEditFormChange('description', v)
								}
								stateStyle={
									editErrors.description ? 'error' : 'default'
								}
								helper={editErrors.description}
							/>
							<View style={styles.section}>
								<Text style={styles.sectionTitle}>
									Способ передачи
								</Text>
								<Dropdown
									options={TRANSFER_METHOD_OPTIONS}
									value={editForm.transferMethod}
									onChange={(v) =>
										handleEditFormChange(
											'transferMethod',
											v,
										)
									}
									placeholder="Выберите способ"
								/>
								{editErrors.transferMethod && (
									<UIText12Reg
										style={{ color: 'red', marginTop: 4 }}
									>
										{editErrors.transferMethod}
									</UIText12Reg>
								)}
							</View>
							<InputBase
								textLabel="Город"
								value={editForm.city}
								onChangeText={(v) =>
									handleEditFormChange('city', v)
								}
								stateStyle={
									editErrors.city ? 'error' : 'default'
								}
								helper={editErrors.city}
							/>
							<InputBase
								textLabel="Вес (г)"
								value={editForm.weightGrams}
								keyboardType="numeric"
								onChangeText={(v) => {
									if (v.includes('.')) return;
									if (isNaN(+v)) return;
									handleEditFormChange('weightGrams', v);
								}}
								stateStyle={
									editErrors.weightGrams ? 'error' : 'default'
								}
								helper={editErrors.weightGrams}
							/>
							{/* Save / Cancel */}
							<View style={styles.actionsRow}>
								<ButtonBase
									color="brand"
									style={styles.actionBtn}
									onPress={handleSaveEdit}
									disabled={isSaving}
								>
									<UIText14SB style={{ color: '#fff' }}>
										{isSaving
											? 'Сохранение...'
											: 'Сохранить'}
									</UIText14SB>
								</ButtonBase>
								<ButtonBase
									color="shaded"
									style={styles.actionBtn}
									onPress={handleCancelEdit}
								>
									<UIText14SB>Отмена</UIText14SB>
								</ButtonBase>
							</View>
						</>
					) : (
						<>
							{/* Title */}
							<Text style={styles.title}>
								{data?.title ?? FALLBACK_TITLE}
							</Text>

							{/* Tags */}
							{tags.length > 0 && (
								<View style={styles.tagsRow}>
									{tags.map((item) => (
										<View key={item.id} style={styles.tag}>
											<UIText14Medium>
												{item.tag}
											</UIText14Medium>
										</View>
									))}
								</View>
							)}

							{/* Description */}
							<View style={styles.section}>
								<Text style={styles.sectionTitle}>
									Описание
								</Text>
								<UIText14Reg style={styles.sectionText}>
									{data?.description ?? FALLBACK_DESCRIPTION}
								</UIText14Reg>
							</View>

							{/* Transfer method */}
							<View style={styles.section}>
								<Text style={styles.sectionTitle}>
									Способы передачи
								</Text>
								<UIText14Reg style={styles.sectionText}>
									{data?.transferMethod ??
										FALLBACK_TRANS_METHOD}
								</UIText14Reg>
							</View>
						</>
					)}

					{/* Author */}
					<View style={styles.authorBlock}>
						<Avatar
							src={donor?.avatarUrl ?? undefined}
							size="medium"
							shape="circle"
						/>
						<View style={styles.authorInfo}>
							<Text style={styles.authorName}>
								{donor?.firstName && donor?.lastName
									? `${donor.firstName} ${donor.lastName}`
									: FALLBACK_FIO}
							</Text>
							<View style={styles.authorMeta}>
								<Rating
									rating={donor?.rating ?? FALLBACK_RATING}
									size="small"
									right
								/>
								<UIText12Reg style={styles.authorMetaText}>
									{(donor?.ecoStats?.itemsReceived ?? 0) +
										(donor?.ecoStats?.itemsGifted ??
											0)}{' '}
									завершённых сделок
								</UIText12Reg>
								{donor?.createdAt && (
									<UIText12Reg style={styles.authorMetaText}>
										На ShareSphere с{' '}
										{donor.createdAt.split('-')[0]} года
									</UIText12Reg>
								)}
							</View>
						</View>
					</View>

					{/* Action buttons */}
					<View style={styles.actionsRow}>
						{settingsButtons.map((btn) => (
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
						))}
					</View>

					{/* Location */}
					<View style={styles.section}>
						<Text style={styles.sectionTitle}>Местоположение</Text>
						<UIText14Reg style={styles.sectionText}>
							{data?.location?.city ?? FALLBACK_LOCATION}
						</UIText14Reg>
					</View>

					{/* Footer */}
					<View style={styles.footerRow}>
						<Text style={styles.footerText}>
							Опубликовано{' '}
							{data?.createdAt?.split('T')[0] ?? FALLBACK_DATE}
						</Text>
						<Text style={styles.dot}>•</Text>
						<Text style={styles.footerText}>
							{data?.viewCount ?? FALLBACK_VIEWS} просмотров
						</Text>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
};

export { AdPage };
