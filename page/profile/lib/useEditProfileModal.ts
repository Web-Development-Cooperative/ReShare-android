import { useEffect, useState } from 'react';

import * as ImagePicker from 'expo-image-picker';

import { useUploadFileMutation } from '@/entities/files';
import {
	useUpdateMyAvatarMutation,
	useUpdateMyProfileMutation,
} from '@/entities/users';
import type {
	UpdateProfileRequest,
	UserProfileDto,
} from '@/shared/api/generated/users-api';

type EditForm = {
	firstName: string;
	lastName: string;
	bio: string;
	city: string;
};

const useEditProfileModal = (profile?: UserProfileDto) => {
	const [visible, setVisible] = useState(false);
	const [form, setForm] = useState<EditForm>({
		firstName: '',
		lastName: '',
		bio: '',
		city: '',
	});
	const [localAvatarUri, setLocalAvatarUri] = useState<string | null>(null);
	const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

	const [updateProfile, { isLoading: isSavingProfile, isError, reset }] =
		useUpdateMyProfileMutation();
	const [updateAvatar] = useUpdateMyAvatarMutation();
	const [uploadFile] = useUploadFileMutation();

	const isLoading = isSavingProfile || isUploadingAvatar;

	useEffect(() => {
		if (profile && visible) {
			setForm({
				firstName: profile.firstName ?? '',
				lastName: profile.lastName ?? '',
				bio: profile.bio ?? '',
				city: profile.city ?? '',
			});
			setLocalAvatarUri(null);
		}
	}, [profile, visible]);

	const open = () => {
		reset();
		setVisible(true);
	};

	const close = () => {
		setVisible(false);
	};

	const handleChange = (field: keyof EditForm, value: string) => {
		setForm((prev) => ({ ...prev, [field]: value }));
	};

	const handlePickAvatar = async () => {
		const permission =
			await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (!permission.granted) return;

		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ImagePicker.MediaTypeOptions.Images,
			allowsEditing: true,
			aspect: [1, 1],
			quality: 0.8,
		});

		if (!result.canceled && result.assets[0]) {
			setLocalAvatarUri(result.assets[0].uri);
		}
	};

	const handleSave = async () => {
		setIsUploadingAvatar(true);
		try {
			if (localAvatarUri) {
				const asset = {
					uri: localAvatarUri,
					name: 'avatar.jpg',
					type: 'image/jpeg',
				} as unknown as Blob;
				const formData = new FormData();
				formData.append('file', asset);
				const fileRecord = await uploadFile(formData).unwrap();
				await updateAvatar({ avatarUrl: fileRecord.url }).unwrap();
			}

			const body: UpdateProfileRequest = {
				firstName: form.firstName.trim(),
				lastName: form.lastName.trim(),
				bio: form.bio.trim() || null,
				city: form.city.trim() || null,
			};
			await updateProfile(body).unwrap();
			close();
		} catch {
			// ошибка отображается через isError
		} finally {
			setIsUploadingAvatar(false);
		}
	};

	return {
		visible,
		open,
		close,
		form,
		handleChange,
		handlePickAvatar,
		localAvatarUri,
		handleSave,
		isLoading,
		isError,
		profile,
	};
};

export { useEditProfileModal };
