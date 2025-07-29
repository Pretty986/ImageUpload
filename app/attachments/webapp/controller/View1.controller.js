sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/upload/UploaderHttpRequestMethod"
], function (Controller, MessageToast, UploaderHttpRequestMethod) {
    "use strict";

    return Controller.extend("myupload.attachments.controller.View1", {
        onInit: function () {},

        onAfterItemAdded: function (oEvt) {
            const item = oEvt.getParameter("item");
            this._createEntity(item).then((id) => {
                this._uploadContent(item, id);
            }).catch((err) => {
                console.error("Error creating entity:", err);
            });
        },

        _createEntity: function (item) {
            const data = {
                mediaType: item.getMediaType(),
                fileName: item.getFileName(),
                size: item.getFileObject().size
            };

            return new Promise((resolve, reject) => {
                $.ajax({
                    url: "/odata/v4/attachments/Files",
                    method: "POST",
                    contentType: "application/json",
                    data: JSON.stringify(data),
                    success: function (result) {
                        resolve(result.ID);
                    },
                    error: function (err) {
                        reject(err);
                    }
                });
            });
        },

        _uploadContent: function (item, id) {
            const url = `/odata/v4/attachments/Files(${id})/content`;
            item.setUploadUrl(url);

            const oUploadSet = this.byId("uploadSet");
            oUploadSet.setHttpRequestMethod(UploaderHttpRequestMethod.Put);
            oUploadSet.uploadItem(item);
        },

        uploadCompleted: function (oEvent) {
            MessageToast.show("Upload completed successfully.");
        },

        onRemovePressed: function (oEvent) {
            oEvent.preventDefault();
            const item = oEvent.getParameter("item");
            const context = item.getBindingContext();

            if (context) {
                context.delete().then(() => {
                    MessageToast.show("File deleted successfully.");
                }).catch((err) => {
                    console.error("Delete failed:", err);
                });
            }
        },

        onOpenPressed: function (oEvent) {
            oEvent.preventDefault();
            const item = oEvent.getSource();
            const fileName = item.getFileName();
            const url = item.getUrl();

            this._downloadFile(url, fileName);
        },

        _downloadFile: function (url, fileName) {
            $.ajax({
                url: url,
                method: "GET",
                xhrFields: {
                    responseType: "blob"
                },
                success: function (data) {
                    const blobUrl = window.URL.createObjectURL(data);
                    const link = document.createElement("a");
                    link.href = blobUrl;
                    link.download = fileName;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    window.URL.revokeObjectURL(blobUrl);
                },
                error: function (err) {
                    console.error("Download failed:", err);
                }
            });
        }
    });
});
