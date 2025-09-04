import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim:true,
        minLength:2
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.']
    },
    password:{
        type:String,
        required:true,
        minLength:6
    },
    agreedToTerms:{
        type:Boolean,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

userSchema.pre('save', async function (next) {
    try{
        if(!this.isModified('password')){
            return next();
        }
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);

        next()
    }
    catch(err){
        return next(err)
    }
});
// i will compare passwords here
userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password)
};
const User = mongoose.model("User",userSchema);
export default User;
