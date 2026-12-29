import { App as CapacitorApp } from '@capacitor/app';
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AndroidBackButton = () => {

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {

        let backButtonListener;

        const setupBackButton = async () => {

            backButtonListener = await CapacitorApp.addListener(
                'backButton',
                ({ canGoBack }) => {

                    if (location.pathname !== '/') {

                        if (canGoBack) {
                            navigate(-1);
                        } else {
                            navigate('/');
                        }

                    } else {
                        CapacitorApp.exitApp();
                    }

                }
            );
        };

        setupBackButton();

        return () => {
            backButtonListener?.remove();
        };

    }, [navigate, location]);

    return null;
};

export default AndroidBackButton