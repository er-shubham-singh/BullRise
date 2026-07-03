import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    course: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Course', 
        required: true 
    },
    paymentId: { 
        type: String, 
        required: true 
    },
    orderId: { 
        type: String, 
        required: true 
    },
    amountPaid: { 
        type: Number, 
        required: true 
    },
    enrolledAt: { 
        type: Date, 
        default: Date.now 
    }
}, {
    timestamps: true
});

export const Enrollment = mongoose.model("Enrollment", enrollmentSchema);
