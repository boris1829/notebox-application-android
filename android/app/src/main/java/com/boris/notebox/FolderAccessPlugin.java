package com.boris.notebox;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.database.Cursor;
import android.content.ContentResolver;
import android.provider.DocumentsContract;
import android.provider.OpenableColumns;
import android.os.Environment;

import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

import androidx.activity.result.ActivityResult;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.JSObject;
import com.getcapacitor.JSArray;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "FolderAccess")
public class FolderAccessPlugin extends Plugin {

    // =====================================
    // DEFAULT DOWNLOADS FOLDER
    // =====================================

    @PluginMethod
    public void chooseDefaultFolder(PluginCall call) {

        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);

        intent.addFlags(
                Intent.FLAG_GRANT_READ_URI_PERMISSION |
                        Intent.FLAG_GRANT_WRITE_URI_PERMISSION |
                        Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);

        try {
            Uri initialUri = DocumentsContract.buildTreeDocumentUri(
                    "com.android.externalstorage.documents",
                    "primary:Download");

            intent.putExtra(DocumentsContract.EXTRA_INITIAL_URI, initialUri);

        } catch (Exception e) {
            // Continue without initial location if unsupported.
        }

        startActivityForResult(
                call,
                intent,
                "defaultFolderResult");
    }

    @ActivityCallback
    private void defaultFolderResult(
            PluginCall call,
            ActivityResult result) {

        if (call == null)
            return;

        if (result.getResultCode() != Activity.RESULT_OK) {
            call.reject("Folder selection cancelled");
            return;
        }

        Intent data = result.getData();

        if (data == null || data.getData() == null) {
            call.reject("No folder selected");
            return;
        }

        try {

            Uri treeUri = data.getData();

            int flags = data.getFlags() &
                    (Intent.FLAG_GRANT_READ_URI_PERMISSION |
                            Intent.FLAG_GRANT_WRITE_URI_PERMISSION);

            getContext().getContentResolver()
                    .takePersistableUriPermission(treeUri, flags);

            String rootId = DocumentsContract.getTreeDocumentId(treeUri);

            Uri noteBoxUri = findOrCreateFolder(
                    treeUri,
                    rootId,
                    "NoteBox");

            if (noteBoxUri == null) {
                call.reject("Unable to create NoteBox folder");
                return;
            }

            String childId = DocumentsContract.getDocumentId(noteBoxUri);

            Uri childTreeUri = DocumentsContract.buildTreeDocumentUri(
                    treeUri.getAuthority(),
                    childId);

            JSObject response = new JSObject();

            response.put("uri", childTreeUri.toString());
            response.put("path", getFolderPath(childId));

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to configure default folder", e);
        }
    }

    // =====================================
    // CHOOSE ANOTHER FOLDER
    // =====================================

    @PluginMethod
    public void chooseFolder(PluginCall call) {

        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);

        intent.addFlags(
                Intent.FLAG_GRANT_READ_URI_PERMISSION |
                        Intent.FLAG_GRANT_WRITE_URI_PERMISSION |
                        Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);

        startActivityForResult(
                call,
                intent,
                "folderPickerResult");
    }

    @ActivityCallback
    private void folderPickerResult(
            PluginCall call,
            ActivityResult result) {

        if (call == null)
            return;

        if (result.getResultCode() != Activity.RESULT_OK) {
            call.reject("Folder selection cancelled");
            return;
        }

        Intent data = result.getData();

        if (data == null || data.getData() == null) {
            call.reject("No folder selected");
            return;
        }

        try {

            Uri folderUri = data.getData();

            int flags = data.getFlags() &
                    (Intent.FLAG_GRANT_READ_URI_PERMISSION |
                            Intent.FLAG_GRANT_WRITE_URI_PERMISSION);

            getContext().getContentResolver()
                    .takePersistableUriPermission(folderUri, flags);

            String documentId = DocumentsContract.getTreeDocumentId(folderUri);

            JSObject response = new JSObject();

            response.put("uri", folderUri.toString());
            response.put("path", getFolderPath(documentId));

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to save folder permission", e);
        }
    }

    // =====================================
    // FIND OR CREATE FOLDER
    // =====================================

    private Uri findOrCreateFolder(
            Uri treeUri,
            String parentId,
            String folderName) throws Exception {

        ContentResolver resolver = getContext().getContentResolver();

        Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
                treeUri,
                parentId);

        String[] projection = {
                DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                DocumentsContract.Document.COLUMN_DISPLAY_NAME,
                DocumentsContract.Document.COLUMN_MIME_TYPE
        };

        try (Cursor cursor = resolver.query(
                childrenUri,
                projection,
                null,
                null,
                null)) {

            if (cursor != null) {

                while (cursor.moveToNext()) {

                    String id = cursor.getString(0);
                    String name = cursor.getString(1);
                    String mime = cursor.getString(2);

                    if (folderName.equals(name) &&
                            DocumentsContract.Document.MIME_TYPE_DIR.equals(mime)) {

                        return DocumentsContract.buildDocumentUriUsingTree(
                                treeUri,
                                id);
                    }
                }
            }
        }

        Uri parentUri = DocumentsContract.buildDocumentUriUsingTree(
                treeUri,
                parentId);

        return DocumentsContract.createDocument(
                resolver,
                parentUri,
                DocumentsContract.Document.MIME_TYPE_DIR,
                folderName);
    }

    // =====================================
    // FOLDER PATH
    // =====================================

    private String getFolderPath(String documentId) {

        try {

            if (documentId.startsWith("primary:")) {

                String relativePath = documentId.substring("primary:".length());

                return Environment.getExternalStorageDirectory()
                        .getAbsolutePath() +
                        "/" + relativePath;
            }

            return documentId;

        } catch (Exception e) {
            return documentId;
        }
    }

    // =====================================
    // SAVE TXT FILE
    // =====================================

    @PluginMethod
    public void saveTextFile(PluginCall call) {

        String folderUriString = call.getString("folderUri");
        String fileName = call.getString("fileName");
        String content = call.getString("content");

        if (folderUriString == null ||
                fileName == null ||
                content == null) {

            call.reject("Missing file information");
            return;
        }

        try {

            Uri treeUri = Uri.parse(folderUriString);

            ContentResolver resolver = getContext().getContentResolver();

            String parentId = DocumentsContract.getTreeDocumentId(treeUri);

            Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
                    treeUri,
                    parentId);

            Uri fileUri = null;

            String[] projection = {
                    DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                    DocumentsContract.Document.COLUMN_DISPLAY_NAME
            };

            try (Cursor cursor = resolver.query(
                    childrenUri,
                    projection,
                    null,
                    null,
                    null)) {

                if (cursor != null) {

                    while (cursor.moveToNext()) {

                        String existingName = cursor.getString(1);

                        if (fileName.equals(existingName)) {

                            String documentId = cursor.getString(0);

                            fileUri = DocumentsContract.buildDocumentUriUsingTree(
                                    treeUri,
                                    documentId);

                            break;
                        }
                    }
                }
            }

            if (fileUri == null) {

                Uri parentUri = DocumentsContract.buildDocumentUriUsingTree(
                        treeUri,
                        parentId);

                fileUri = DocumentsContract.createDocument(
                        resolver,
                        parentUri,
                        "text/plain",
                        fileName);
            }

            if (fileUri == null) {
                call.reject("Unable to create TXT file");
                return;
            }

            try (OutputStream output = resolver.openOutputStream(fileUri, "wt")) {

                if (output == null) {
                    call.reject("Unable to open file");
                    return;
                }

                output.write(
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

    // =====================================
    // READ TXT FILES
    // =====================================

    @PluginMethod
    public void readTextFiles(PluginCall call) {

        String folderUriString = call.getString("folderUri");

        if (folderUriString == null ||
                folderUriString.isEmpty()) {

            call.reject("Folder URI is missing");
            return;
        }

        try {

            Uri treeUri = Uri.parse(folderUriString);

            String parentId = DocumentsContract.getTreeDocumentId(treeUri);

            Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
                    treeUri,
                    parentId);

            String[] projection = {
                    DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                    DocumentsContract.Document.COLUMN_DISPLAY_NAME
            };

            JSArray files = new JSArray();

            ContentResolver resolver = getContext().getContentResolver();

            try (Cursor cursor = resolver.query(
                    childrenUri,
                    projection,
                    null,
                    null,
                    null)) {

                if (cursor != null) {

                    while (cursor.moveToNext()) {

                        String documentId = cursor.getString(0);
                        String fileName = cursor.getString(1);

                        if (fileName == null ||
                                !fileName.toLowerCase().endsWith(".txt")) {
                            continue;
                        }

                        Uri fileUri = DocumentsContract.buildDocumentUriUsingTree(
                                treeUri,
                                documentId);

                        StringBuilder content = new StringBuilder();

                        try (InputStream input = resolver.openInputStream(fileUri)) {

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

            JSObject response = new JSObject();

            response.put("files", files);

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to read TXT files", e);
        }
    }

    // =====================================
    // DELETE TXT FILE
    // =====================================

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

            String parentId = DocumentsContract.getTreeDocumentId(treeUri);

            Uri childrenUri = DocumentsContract.buildChildDocumentsUriUsingTree(
                    treeUri,
                    parentId);

            String[] projection = {
                    DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                    DocumentsContract.Document.COLUMN_DISPLAY_NAME
            };

            try (Cursor cursor = resolver.query(
                    childrenUri,
                    projection,
                    null,
                    null,
                    null)) {

                if (cursor != null) {

                    while (cursor.moveToNext()) {

                        String existingName = cursor.getString(1);

                        if (fileName.equals(existingName)) {

                            String documentId = cursor.getString(0);

                            Uri fileUri = DocumentsContract.buildDocumentUriUsingTree(
                                    treeUri,
                                    documentId);

                            boolean deleted = DocumentsContract.deleteDocument(
                                    resolver,
                                    fileUri);

                            if (!deleted) {
                                call.reject("Unable to delete TXT file");
                                return;
                            }

                            JSObject response = new JSObject();

                            response.put("success", true);

                            call.resolve(response);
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

    // =====================================
    // OPEN TXT FILE FROM OTHER APPS
    // =====================================

    @PluginMethod
    public void readIncomingText(PluginCall call) {

        try {

            Intent intent = getActivity().getIntent();

            Uri fileUri = intent.getData();

            if (fileUri == null) {
                call.resolve(new JSObject());
                return;
            }

            String selectedFolderUri = call.getString("folderUri");

            boolean isInSelectedFolder = false;

            if (selectedFolderUri != null &&
                    !selectedFolderUri.isEmpty()) {

                Uri treeUri = Uri.parse(selectedFolderUri);

                Uri parentUri = DocumentsContract.buildDocumentUriUsingTree(
                        treeUri,
                        DocumentsContract.getTreeDocumentId(treeUri));

                try {

                    isInSelectedFolder = DocumentsContract.isChildDocument(
                            getContext().getContentResolver(),
                            parentUri,
                            fileUri);

                } catch (Exception ignored) {
                    isInSelectedFolder = false;
                }
            }

            StringBuilder content = new StringBuilder();

            try (InputStream input = getContext().getContentResolver()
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

            String fileName = "Opened Note.txt";

            try (Cursor cursor = getContext().getContentResolver().query(
                    fileUri,
                    new String[] { OpenableColumns.DISPLAY_NAME },
                    null,
                    null,
                    null)) {

                if (cursor != null && cursor.moveToFirst()) {
                    fileName = cursor.getString(0);
                }
            }

            JSObject response = new JSObject();

            response.put("name", fileName);
            response.put("content", content.toString());
            response.put("uri", fileUri.toString());
            response.put("isInSelectedFolder", isInSelectedFolder);

            getActivity().setIntent(new Intent());

            call.resolve(response);

        } catch (Exception e) {
            call.reject("Unable to read opened TXT file", e);
        }
    }
}