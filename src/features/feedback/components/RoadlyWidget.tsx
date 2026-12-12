import { useEffect, useRef } from "react";
import { useAuthContext } from "../../auth/context/AuthProvider";
import api from "../../../shared/api/apiClient";

type RoadlyInitOptions = {
    container: HTMLElement | string;
    widgetKey: string;
    getToken: () => Promise<string>;
    theme?: 'light' | 'dark' | 'auto';
    language?: 'en' | 'he';
};

declare global {
    interface Window {
        Roadly?: { init: (options: RoadlyInitOptions) => void };
    }
}

const widgetUrl = import.meta.env.VITE_ROADLY_WIDGET_URL;
const widgetKey = import.meta.env.VITE_ROADLY_WIDGET_KEY;

// The API signs the logged-in user's identity with the Roadly secret.
const getRoadlyToken = () => api.get<string>('/roadly/token').then((response) => response.data);

let scriptPromise: Promise<void> | null = null;

const loadWidgetScript = (src: string) => {
    if (window.Roadly) return Promise.resolve();

    if (!scriptPromise) {
        scriptPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => {
                scriptPromise = null;
                script.remove();
                reject(new Error(`Failed to load Roadly widget from ${src}`));
            };
            document.body.appendChild(script);
        });
    }

    return scriptPromise;
};

export default function RoadlyWidget() {
    const { user } = useAuthContext();
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!widgetUrl || !widgetKey || !user) return;

        let cancelled = false;

        loadWidgetScript(widgetUrl)
            .then(() => {
                const container = containerRef.current;

                // Roadly has no destroy(); it skips containers that already host a widget.
                if (cancelled || !container || !window.Roadly) return;

                window.Roadly.init({
                    container,
                    widgetKey,
                    getToken: getRoadlyToken,
                    theme: 'auto',
                    language: 'he'
                });
            })
            .catch((error) => console.error(error));

        return () => {
            cancelled = true;
        };
    }, [user]);

    if (!widgetUrl || !widgetKey || !user) return null;

    return <div ref={containerRef} />;
}
