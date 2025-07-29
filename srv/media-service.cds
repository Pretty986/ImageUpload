using { myupload.media as db } from '../db/Schema';

service Attachments {
    entity Files as projection on db.Files;
}
