import React, { useEffect } from 'react';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { registerPlugin } from '@capacitor/core';

const ApkUpdater = registerPlugin('ApkUpdater');
const publishUpdateStatus = (detail) => {
    window.noteboxUpdateInfo = detail;

    window.dispatchEvent(
        new CustomEvent('notebox-update-status', { detail })
    );
};

const AppUpdateChecker = () => {
    useEffect(() => {
        const checkForUpdate = async (manual = false) => {
            publishUpdateStatus({ status: 'checking' });
            try {
                let currentVersionCode = 3;

                if (Capacitor.isNativePlatform()) {
                    const appInfo = await App.getInfo();
                    currentVersionCode = Number(appInfo.build);
                }
                const response = await fetch(
                    'https://raw.githubusercontent.com/boris1829/notebox-application-android/main/public/version.json?t=' + Date.now()
                );
                if (!response.ok) {
                    throw new Error('Unable to check updates');
                }
                const data = await response.json();
                if (
                    Number(data.versionCode) > currentVersionCode &&
                    data.apkUrl
                ) {
                    publishUpdateStatus({
                        status: 'available',
                        version: data.versionName
                    });
                    if (manual) {
                        const update = window.confirm(
                            `New Update Available!\n\nVersion: ${data.versionName}\n\n${data.releaseNotes}\n\nDo you want to update NoteBox?`
                        );
                        if (update) {
                            await ApkUpdater.downloadAndInstall({
                                url: data.apkUrl
                            });
                        }
                    } else {

                        const update = window.confirm(
                            `New Update Available!\n\nVersion: ${data.versionName}\n\n${data.releaseNotes}\n\nDo you want to update NoteBox?`
                        );
                        if (update) {
                            await ApkUpdater.downloadAndInstall({
                                url: data.apkUrl
                            });
                        }
                    }
                } else {
                    publishUpdateStatus({
                        status: 'uptodate',
                        version: data.versionName
                    });
                    if (manual) {
                        alert('NoteBox is already up to date!');
                    }
                }
            } catch (error) {
                console.error('Update check failed:', error);
                publishUpdateStatus({ status: 'error' });
                if (manual) {
                    alert('Unable to check for updates. Please try again.');
                }
            }
        };
        window.noteboxCheckUpdate = () => checkForUpdate(true);
        checkForUpdate(false);
        return () => {
            delete window.noteboxCheckUpdate;
        };
    }, []);
    return null;
};

export default AppUpdateChecker;