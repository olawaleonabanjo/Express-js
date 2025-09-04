import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        minLength: [3, 'Username must be at least 3 characters long'],
        maxLength: [30, 'Username cannot exceed 30 characters']
    },
    email:{
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
        lowercase: true
    },
    password:{
        type: String,
        required: [true, 'Password is required'],
        minLength: [8, 'Password must be at least 6 characters long'], 


    }
},{ timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;