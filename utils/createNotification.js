
import Notification from '../models/Notification.js';
const createNotification = async ({
    userId,
    title,
    message,
    type = 'general',
    data = {},
}) => {
    try {
        const notification = await Notification.create({
            userId,
            title,
            message,
            type,
            data,
        });

        return notification;

    } catch (error) {
        console.error('Create notification error:', error);
        throw error;
    }
};

export default createNotification;
