namespace myupload.media;

using {
    cuid,
    managed
} from '@sap/cds/common';

entity Files : cuid, managed {
    @Core.MediaType: mediaType
    @Core.ContentDisposition.Type: 'inline'
    content: LargeBinary;

    @Core.IsMediaType: true
    mediaType: String;
    fileName: String;
    size: Integer;
    url: String;
}
