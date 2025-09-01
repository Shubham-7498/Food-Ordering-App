import {SplashScreen, Stack} from "expo-router";
import { useFonts } from 'expo-font';
import { useEffect, useState } from "react";

import './global.css';
import * as Sentry from '@sentry/react-native';
import useAuthStore from "./store/auth.store";

Sentry.init({
  dsn: "https://2e420f0cc5f0b004b59f0ba9db88b4bf@o4509904707584000.ingest.us.sentry.io/4509905559027722",
  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Configure Session Replay
  replaysSessionSampleRate: 1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});

export default Sentry.wrap(function RootLayout() {
  const { isLoading, fetchAuthenticatedUser } = useAuthStore();
  const [authInitialized, setAuthInitialized] = useState(false);

  const [fontsLoaded, error] = useFonts({
    "QuickSand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
    "QuickSand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
    "QuickSand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
    "QuickSand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "QuickSand-Light": require('../assets/fonts/Quicksand-Light.ttf'),
  });

  useEffect(() => {
    if(error) throw error;
    if(fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded, error]);

  useEffect(() => {
    if (!authInitialized) {
      fetchAuthenticatedUser().finally(() => {
        setAuthInitialized(true);
      });
    }
  }, [authInitialized, fetchAuthenticatedUser]);

  if(!fontsLoaded || !authInitialized) {
    return null; // Keep splash screen visible while loading
  }

  return <Stack screenOptions={{ headerShown: false }} />;
});

Sentry.showFeedbackWidget();