import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Subscription name is required'],
        trim: true,
        minLength: [2, 'Subscription name must be at least 2 characters long'],
        maxLength: [100, 'Subscription name cannot exceed 100 characters']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price must be greater than 0'],
    },
    currency:{
        type: String,
        enum: ['NGN', 'USD', 'EUR', 'CAD'],
        default: 'NGN'
    },
    frequency:{
        type: String,
        enum:['daily', 'weekly', 'monthly', 'yearly'],
    },
    category:{
        type: String,
        enum:['entertainment', 'education', 'productivity', 'health', 'news', 'other'],
    },
    paymentMethod:{
        type: String,
        required: true,
        enum:['credit_card', 'debit_card', 'paypal', 'bank_transfer', 'crypto', 'other'],
        trim: true,
    },
    status:{
        type: String,
        enum:['active', 'cancelled', 'expired'],
        default: 'active'
    },
    startDate:{
        type: Date,
        required: true,
        validate:{
            validator: (value)=> value <= new Date(),
            message: 'Start date must be in the past'
        }
    },
    renewalDate:{
        type: Date,
        required: true,
        validate:{
            validator: function(value){ return value > this.startDate },
            message: 'Renewal date must be after the start date'
        }
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required: true,
        index: true,
    }
}, { timestamps: true });


subscriptionSchema.pre('save', function(next){
    if(!this.renewalDate){
        const renewalDatePeriods ={
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        };
        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalDatePeriods[this.frequency]);
    }

    if (this.renewalDate < new Date()){
        this.status = 'expired';
    }

    next();
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;