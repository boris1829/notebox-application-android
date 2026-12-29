import React, { useEffect } from 'react';
import { App } from '@capacitor/app';
import { registerPlugin } from '@capacitor/core';

const ApkUpdater = registerPlugin('ApkUpdater');

const AppUpdateChecker = () => {

    useEffect(() => {
        const checkForUpdate = async () => {

            try {
                // Get installed app version
                const appInfo = await App.getInfo();

                const currentVersionCode = Number(appInfo.build);

                // Fetch latest version from GitHub
                const response = await fetch(
                    'https://raw.githubusercontent.com/boris1829/notebox-application-android/main/public/version.json?t=' + Date.now()
                );

                if (!response.ok) {
                    throw new Error('Unable to check updates');
                }

                const data = await response.json();
                // Compare versions
                if (
                    Number(data.versionCode) > currentVersionCode &&
                    data.apkUrl
                ) {

                    const update = window.confirm(
                        `New Update Available!\n\n` +
                        `Version: ${data.versionName}\n\n` +
                        `${data.releaseNotes}\n\n` +
                        `Do you want to update NoteBox?`
                    );

                    if (update) {

                        await ApkUpdater.downloadAndInstall({
                            url: data.apkUrl
                        });

                    }
                }

            } catch (error) {

                console.error('Update check failed:', error);

            }
        };

        checkForUpdate();

    }, []);

    return null;
};

export default AppUpdateChecker;