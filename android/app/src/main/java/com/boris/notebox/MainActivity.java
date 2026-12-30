package com.boris.notebox;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import android.content.Intent;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {

        registerPlugin(ApkUpdaterPlugin.class);
        registerPlugin(FolderAccessPlugin.class);

        super.onCreate(savedInstanceState);

        EdgeToEdge.enable(this);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);

        setIntent(intent);

        if (getBridge() != null) {
            getBridge().triggerJSEvent(
                    "fileOpen",
                    "window",
                    "{}");
        }
    }
}