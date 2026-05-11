import { Schema, model } from "mongoose";

const contactSchema = new Schema({
    firstName: {
        type: String,
        default: ''
    },
    lastName: {
        type: String,
        default: ''
    },
    email: {
        type: String,
        default: '',
    },
    mobile: {
        type: String,
        default: '',
    },
    notes: {
        type: String,
        default: '',
    },
    isFavorite: {
        type: Boolean,
        default: false,
    },
},
    { timestamps: true }
);
const Contacts = model('Contacts', contactSchema);

export default Contacts;