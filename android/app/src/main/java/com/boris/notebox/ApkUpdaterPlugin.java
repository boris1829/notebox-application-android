package com.boris.notebox;

import android.app.DownloadManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "ApkUpdater")
public class ApkUpdaterPlugin extends Plugin {

    @PluginMethod
    public void downloadAndInstall(PluginCall call) {

        String url = call.getString("url");

        if (url == null || url.isEmpty()) {
            call.reject("APK URL is missing");
            return;
        }

        Context context = getContext();

        // Check installation permission
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
                !context.getPackageManager().canRequestPackageInstalls()) {

            Intent settingsIntent = new Intent(
                    Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + context.getPackageName())
            );

            getActivity().startActivity(settingsIntent);

            call.reject("Please allow installation permission and try again");
            return;
        }

        DownloadManager downloadManager =
                (DownloadManager) context.getSystemService(Context.DOWNLOAD_SERVICE);

        DownloadManager.Request request =
                new DownloadManager.Request(Uri.parse(url));

        request.setTitle("NoteBox Update");
        request.setDescription("Downloading new version...");
        request.setNotificationVisibility(
                DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED
        );

        request.setDestinationInExternalFilesDir(
                context,
                Environment.DIRECTORY_DOWNLOADS,
                "notebox-update.apk"
        );

        long downloadId = downloadManager.enqueue(request);

        BroadcastReceiver receiver = new BroadcastReceiver() {

            @Override
            public void onReceive(Context ctx, Intent intent) {

                long completedId = intent.getLongExtra(
                        DownloadManager.EXTRA_DOWNLOAD_ID, -1
                );

                if (completedId != downloadId) {
                    return;
                }

                try {
                    context.unregisterReceiver(this);

                    Cursor cursor = downloadManager.query(
                            new DownloadManager.Query().setFilterById(downloadId)
                    );

                    if (cursor == null || !cursor.moveToFirst()) {
                        if (cursor != null) cursor.close();
                        call.reject("Download failed");
                        return;
                    }

                    int status = cursor.getInt(
                            cursor.getColumnIndexOrThrow(
                                    DownloadManager.COLUMN_STATUS
                            )
                    );

                    cursor.close();

                    if (status != DownloadManager.STATUS_SUCCESSFUL) {
                        call.reject("APK download failed");
                        return;
                    }

                    Uri apkUri =
                            downloadManager.getUriForDownloadedFile(downloadId);

                    if (apkUri == null) {
                        call.reject("APK file not found");
                        return;
                    }

                    Intent installIntent = new Intent(Intent.ACTION_VIEW);

                    installIntent.setDataAndType(
                            apkUri,
                            "application/vnd.android.package-archive"
                    );

                    installIntent.addFlags(
                            Intent.FLAG_ACTIVITY_NEW_TASK |
                            Intent.FLAG_GRANT_READ_URI_PERMISSION
                    );

                    getActivity().startActivity(installIntent);

                    call.resolve();

                } catch (Exception e) {
                    call.reject("Installation error: " + e.getMessage());
                }
            }
        };

        IntentFilter filter = new IntentFilter(
                DownloadManager.ACTION_DOWNLOAD_COMPLETE
        );

        if (Build.VERSION.SDK_INT >= 33) {
            context.registerReceiver(
                    receiver,
                    filter,
                    Context.RECEIVER_EXPORTED
            );
        } else {
            context.registerReceiver(receiver, filter);
        }
    }
}