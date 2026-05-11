import jstoxml from 'jstoxml';
import * as ContactService from '../../services/contact.service.js';
import { validate } from '../../util.js';



export async function getAllContacts(req, res, next) {
    try {
        const contacts = await ContactService.getAll();
        res.format({
            json: () => res.status(200).json(contacts),
            xml: ()=> res.status(200).send(jstoxml.toXML(contacts.map(contact => contact.toObject()))),
    });
    } catch (err) {
        return next(err);
    }
} 

export async function createContact(req, res, next) {
    try {
        validate(req.body);
        const contact = await ContactService.create(req.body);
        res.format({
            json: () => res.status(201).json(contact),
            xml: () => res.status(201).send(jstoxml.toXML(contact.toObject())),
    });
    } catch (err) {
        return next(err);
    }
}

export async function getSingleContact(req, res, next) {
    try {
        const contact = await ContactService.getById(req.params.contactId);
        res.format({
            json: () => res.status(200).json(contact),
            xml: () => res.status(200).send(jstoxml.toXML(contact.toObject())),
    });
    } catch (err) {
        return next(err);
    }
}

export async function updateContact(req, res, next) {
    try {
        const contact = await ContactService.updateById(req.params.contactId, req.body);
        res.format({
            json: () => res.status(200).json(contact),
            xml: () => res.status(200).send(jstoxml.toXML(contact.toObject())),
    });
    } catch (err) {
        return next(err);
    }
}

export async function deleteContact(req, res, next) {
    try {
        await ContactService.deleteById(req.params.contactId);
        res.status(204).send();
    } catch (err) {
        return next(err);
    }
}