import User from '../models/User.js';
const GetUserDetails = async (userId) => {
    console.log('Fetching user details for userId:', userId);
    try {
        const user = await User.findById(userId).select('-password');

        if (!user) {
            return null;
        }

        return user;

    } catch (error) {
        console.log('Get User Details Error:', error);
        throw error;
    }
};

export default GetUserDetails;
// 6b169f6e55ec4dd0fb8fda0d