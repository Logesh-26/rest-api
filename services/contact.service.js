import Contacts from "../models/contact.model.js";

export function getAll() {
    return Contacts.find();
};

export function create(contact) {
    return Contacts.create(contact);
};

export function getById(id) {
    return Contacts.findById({_id: id});
};

export function updateById(id, updatedContact) {
    return Contacts.findByIdAndUpdate({ _id: id }, updatedContact);
};

export function deleteById (id){
    return Contacts.findByIdAndDelete({_id: id})
}