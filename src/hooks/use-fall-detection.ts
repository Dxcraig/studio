'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { checkFallStatus, getEmergencyAudio } from '@/lib/actions';
import type { ActivityLogEntry, GeolocationCoordinates } from '@/lib/types';
import { useToast } from './use-toast';

export function useFallDetection() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [isFallDetected, setIsFallDetected] = useState(false);
  const [isEmergency, setIsEmergency] = useState(false);
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>([]);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const { toast } = useToast();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const logActivity = useCallback((event: string, details: string, isFall: boolean = false) => {
    setActivityLog((prev) => [
      {
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        event,
        details,
        isFall,
      },
      ...prev,
    ].slice(0, 20)); // Keep last 20 entries
  }, []);

  const getLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude });
          logActivity('Location Acquired', `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
        },
        (error) => {
          console.error('Geolocation error:', error);
          logActivity('Location Error', 'Could not acquire location.');
          toast({
            variant: 'destructive',
            title: 'Location Error',
            description: 'Could not get your location. Emergency alerts may not include it.',
          });
        },
        { enableHighAccuracy: true } // Request high accuracy
      );
    } else {
      logActivity('Location Error', 'Geolocation is not supported by this browser.');
    }
  }, [logActivity, toast]);


  const stopMonitoring = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsMonitoring(false);
    logActivity('Monitoring Stopped', 'Background monitoring has been deactivated.');
  }, [logActivity]);

  const startMonitoring = useCallback(() => {
    setIsMonitoring(true);
    logActivity('Monitoring Started', 'Background monitoring for falls is active.');
    getLocation(); // Get initial location
    
    intervalRef.current = setInterval(async () => {
      const result = await checkFallStatus();
      if (result) {
        logActivity(
          `Analysis: ${result.type}`,
          result.reason,
          result.isFall
        );
        if (result.isFall && result.confidence > 0.8) {
          setIsFallDetected(true);
          stopMonitoring();
        }
      }
    }, 5000); // Check every 5 seconds
  }, [logActivity, stopMonitoring, getLocation]);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleToggleMonitoring = () => {
    if (isMonitoring) {
      stopMonitoring();
    } else {
      startMonitoring();
    }
  };

  const cancelAlert = () => {
    setIsFallDetected(false);
    setIsEmergency(false);
    setAudioUrl(null);
    logActivity('Alert Cancelled', 'User confirmed they are okay.');
    toast({
      title: 'Alert Cancelled',
      description: 'We\'re glad you\'re okay. Resuming normal operation.',
    });
  };

  const confirmEmergency = async () => {
    setIsEmergency(true);
    // Get the latest location
    getLocation();

    const locationString = location
      ? `The user's last known location is latitude ${location.latitude.toFixed(4)}, longitude ${location.longitude.toFixed(4)}.`
      : 'The user\'s location is not available.';

    logActivity('Emergency Confirmed', `Contacting services. ${locationString}`);
    toast({
      title: 'Emergency Alert Sent',
      description: 'Emergency services and contacts have been notified.',
      variant: 'destructive',
    });
    
    const audioData = await getEmergencyAudio({ location: locationString });
    if (audioData?.media) {
      setAudioUrl(audioData.media);
    }
  };

  return {
    isMonitoring,
    isFallDetected,
    isEmergency,
    activityLog,
    audioUrl,
    handleToggleMonitoring,
    cancelAlert,
    confirmEmergency,
  };
}
