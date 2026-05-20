type Message = {
	id: string;
	senderId: string;
	senderName: string;
	senderAvatar: string | null;
	time: string;
	text: string;
	isOwn: boolean;
};

export type { Message };
