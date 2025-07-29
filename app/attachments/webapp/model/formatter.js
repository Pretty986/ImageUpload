sap.ui.define([], function () {
    "use strict";
    return {
        formatThumbnailurl: function (mediaType) {
            if (mediaType && mediaType.startsWith("image/")) {
                return "sap-icon://attachment-photo";
            }
            return "sap-icon://document";
        }
    };
});