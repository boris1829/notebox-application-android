package com.boris.notebox;

import android.content.Intent;
import android.net.Uri;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.JSObject;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import android.database.Cursor;
import android.content.ContentResolver;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import android.provider.DocumentsContract;
import com.getcapacitor.JSArray;
import java.io.InputStream;
import android.content.Intent;
import android.provider.OpenableColumns;

@CapacitorPlugin(name = "FolderAccess")
public class FolderAccessPlugin extends Plugin {

    @PluginMethod
    public void chooseFolder(PluginCall call) {

        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);

        intent.addFlags(
                Intent.FLAG_GRANT_READ_URI_PERMISSION |
                        Intent.FLAG_GRANT_WRITE_URI_PERMISSION |
                        Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);

        startActivityForResult(call, intent, "folderPickerResult");
    }

    @ActivityCallback
    private void folderPickerResult(
            PluginCall call,
            ActivityResult result) {

        if (call == null)
            return;

        if (result.getResultCode() != android.app.Activity.RESULT_OK) {
            call.reject("Folder selection cancelled");
            return;
        }

        Intent data = result.getData();

        if (data == null || data.getData() == null) {
            call.reject("No folder selected");
            return;
        }

        Uri folderUri = data.getData();

        int flags = data.getFlags() &
                (Intent.FLAG_GRANT_READ_URI_PERMISSION |
                        Intent.FLAG_GRANT_WRITE_URI_PERMISSION);

        try {

            getContext().getContentResolver()
                    .takePersistableUriPermission(folderUri, flags);

            JSObject response = new JSObject();

            response.put("uri", folderUri.toString());

            call.resolve(response);

        } catch (Exception e) {

            call.reject("Unable to save folder permission", e);
        }
    }

    @PluginMethod
    public void saveTextFile(PluginCall call) {

        String folderUriString = call.getString("folderUri");
        String fileName = call.getString("fileName");
        String content = call.getString("content");

        if (folderUriString == null || fileName == null || content == null) {
            call.reject("Missing file information");
            return;
        }

        try {

            Uri treeUri = Uri.parse(folderUriString);

            ContentResolver resolver = getContext().getContentResolver();

            String treeDocumentId = android.provider.DocumentsContract.getTreeDocumentId(treeUri);

            Uri parentUri = android.provider.DocumentsContract.buildDocumentUriUsingTree(
                    treeUri, treeDocumentId);

            Uri childrenUri = android.provider.DocumentsContract.buildChildDocumentsUriUsingTree(
                    treeUri, treeDocumentId);

            Uri fileUri = null;

            String[] projection = {
                    android.provider.DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                    android.provider.DocumentsContract.Document.COLUMN_DISPLAY_NAME
            };

            try (Cursor cursor = resolver.query(
                    childrenUri, projection, null, null, null)) {

                if (cursor != null) {

                    while (cursor.moveToNext()) {

                        String existingName = cursor.getString(1);

                        if (fileName.equals(existingName)) {

                            String documentId = cursor.getString(0);

                            fileUri = android.provider.DocumentsContract
                                    .buildDocumentUriUsingTree(treeUri, documentId);

                            break;
                        }
                    }
                }
            }

            // Create new file if it does not exist
            if (fileUri == null) {

                fileUri = android.provider.DocumentsContract.createDocument(
                        resolver,
                        parentUri,
                        "text/plain",
                        fileName);
            }

            if (fileUri == null) {
                call.reject("Unable to create TXT file");
                return;
            }

            // Write or update file content
            try (OutputStream outputStream = resolver.openOutputStream(fileUri, "wt")) {

                if (outputStream == null) {
                    call.reject("Unable to open file");
                    return;
                }

                outputStream.write(
                        content.getBytes(StandardCharsets.UTF_8));
            }

            JSObject response = new JSObject();
            response.put("success", true);
            response.put("fileName", fileName);

            call.resolve(response);

        } catch (Exception e) {

            call.reject("TXT file saving failed", e);
        }
    }

    @PluginMethod
    public void deleteTextFile(PluginCall call) {

        String folderUriString = call.getString("folderUri");
        String fileName = call.getString("fileName");

        if (folderUriString == null || fileName == null) {
            call.reject("Missing file information");
            return;
        }

        try {
            Uri treeUri = Uri.parse(folderUriString);

            ContentResolver resolver = getContext().getContentResolver();

            String treeDocumentId = DocumentsContract.getTreeDocumentId(treeUri);

            Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
                    treeUri, treeDocumentId);

            String[] projection = {
                    DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                    DocumentsContract.Document.COLUMN_DISPLAY_NAME
            };

            try (Cursor cursor = resolver.query(
                    childrenUri, projection, null, null, null)) {

                if (cursor != null) {
                    while (cursor.moveToNext()) {

                        String existingName = cursor.getString(1);

                        if (fileName.equals(existingName)) {

                            String documentId = cursor.getString(0);

                            Uri fileUri = DocumentsContract.buildDocumentUriUsingTree(
                                    treeUri, documentId);

                            boolean deleted = DocumentsContract.deleteDocument(
                                    resolver, fileUri);

                            if (deleted) {
                                JSObject response = new JSObject();
                                response.put("success", true);
                                call.resolve(response);
                            } else {
                                call.reject("Unable to delete TXT file");
                            }

                            return;
                        }
                    }
                }
            }

            call.reject("TXT file not found");

        } catch (Exception e) {
            call.reject("TXT file deletion failed", e);
        }
    }

    @PluginMethod
    public void readTextFiles(PluginCall call) {
        String folderUriString = call.getString("folderUri");

        if (folderUriString == null || folderUriString.isEmpty()) {
            call.reject("Folder URI is missing");
            return;
        }

        try {
            Uri treeUri = Uri.parse(folderUriString);

            String parentDocumentId = DocumentsContract.getTreeDocumentId(treeUri);

            Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
                    treeUri,
                    parentDocumentId);

            String[] projection = {
                    DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                    DocumentsContract.Document.COLUMN_DISPLAY_NAME,
                    DocumentsContract.Document.COLUMN_MIME_TYPE
            };

            JSArray files = new JSArray();

            try (Cursor cursor = getContext()
                    .getContentResolver()
                    .query(childrenUri, projection, null, null, null)) {

                if (cursor != null) {
                    while (cursor.moveToNext()) {

                        String documentId = cursor.getString(0);
                        String fileName = cursor.getString(1);
                        String mimeType = cursor.getString(2);

                        if (fileName == null ||
                                !fileName.toLowerCase().endsWith(".txt")) {
                            continue;
                        }

                        Uri fileUri = DocumentsContract.buildDocumentUriUsingTree(
                                treeUri,
                                documentId);

                        StringBuilder content = new StringBuilder();

                        try (InputStream input = getContext()
                                .getContentResolver()
                                .openInputStream(fileUri)) {

                            if (input != null) {
                                byte[] buffer = new byte[4096];
                                int length;

                                while ((length = input.read(buffer)) != -1) {
                                    content.append(
                                            new String(
                                                    buffer,
                                                    0,
                                                    length,
                                                    StandardCharsets.UTF_8));
                                }
                            }
                        }

                        JSObject file = new JSObject();
                        file.put("name", fileName);
                        file.put("content", content.toString());
                        file.put("uri", fileUri.toString());

                        files.put(file);
                    }
                }
            }

            JSObject result = new JSObject();
            result.put("files", files);

            call.resolve(result);

        } catch (Exception e) {
            call.reject("Unable to read TXT files", e);
        }
    }

    @PluginMethod
    public void readIncomingText(PluginCall call) {

        try {
            Intent intent = getActivity().getIntent();

            Uri fileUri = intent.getData();

            String selectedFolderUri = call.getString("folderUri");

            boolean isInSelectedFolder = false;

            if (selectedFolderUri != null && !selectedFolderUri.isEmpty()) {

                Uri treeUri = Uri.parse(selectedFolderUri);

                Uri parentUri = DocumentsContract.buildDocumentUriUsingTree(
                        treeUri,
                        DocumentsContract.getTreeDocumentId(treeUri));

                try {
                    isInSelectedFolder = DocumentsContract.isChildDocument(
                            getContext().getContentResolver(),
                            parentUri,
                            fileUri);
                } catch (Exception e) {
                    isInSelectedFolder = false;
                }
            }

            if (fileUri == null) {
                call.resolve(new JSObject());
                return;
            }

            StringBuilder content = new StringBuilder();

            try (InputStream input = getContext()
                    .getContentResolver()
                    .openInputStream(fileUri)) {

                if (input != null) {
                    byte[] buffer = new byte[4096];
                    int length;

                    while ((length = input.read(buffer)) != -1) {
                        content.append(new String(
                                buffer,
                                0,
                                length,
                                StandardCharsets.UTF_8));
                    }
                }
            }

            JSObject result = new JSObject();

            String fileName = "Opened Note.txt";

            try (Cursor cursor = getContext()
                    .getContentResolver()
                    .query(fileUri,
                            new String[] { OpenableColumns.DISPLAY_NAME },
                            null, null, null)) {

                if (cursor != null && cursor.moveToFirst()) {
                    fileName = cursor.getString(0);
                }
            }

            result.put("name", fileName);
            result.put("content", content.toString());
            result.put("uri", fileUri.toString());
            result.put("isInSelectedFolder", isInSelectedFolder);
            // Clear the received intent after reading
            getActivity().setIntent(new Intent());

            call.resolve(result);

        } catch (Exception e) {
            call.reject("Unable to read opened TXT file", e);
        }
    }
}