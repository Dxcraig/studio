'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { checkFallStatus } from '@/lib/actions';
import type { ActivityLogEntry } from '@/lib/types';
import { useToast } from './use-toast';

export function useFallDetection() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [isFallDetected, setIsFallDetected] = useState(false);
  const [isEmergency, setIsEmergency] = useState(false);
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>([]);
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
  }, [logActivity, stopMonitoring]);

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
    logActivity('Alert Cancelled', 'User confirmed they are okay.');
    toast({
      title: 'Alert Cancelled',
      description: 'We\'re glad you\'re okay. Resuming normal operation.',
    });
  };

  const confirmEmergency = () => {
    setIsEmergency(true);
    logActivity('Emergency Confirmed', 'Contacting emergency services and contacts.');
    toast({
      title: 'Emergency Alert Sent',
      description: 'Emergency services and contacts have been notified.',
      variant: 'destructive',
    });
  };

  return {
    isMonitoring,
    isFallDetected,
    isEmergency,
    activityLog,
    handleToggleMonitoring,
    cancelAlert,
    confirmEmergency,
  };
}
