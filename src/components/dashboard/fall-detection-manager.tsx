'use client';

import { useFallDetection } from '@/hooks/use-fall-detection';
import MonitoringPanel from './monitoring-panel';
import ActivityLog from './activity-log';
import FallDetectedDialog from './fall-detected-dialog';

export default function FallDetectionManager() {
  const {
    isMonitoring,
    isFallDetected,
    isEmergency,
    activityLog,
    audioUrl,
    handleToggleMonitoring,
    cancelAlert,
    confirmEmergency,
  } = useFallDetection();

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <MonitoringPanel
            isMonitoring={isMonitoring}
            onToggleMonitoring={handleToggleMonitoring}
          />
        </div>
        <div className="lg:col-span-2">
          <ActivityLog log={activityLog} />
        </div>
      </div>
      <FallDetectedDialog
        isOpen={isFallDetected}
        isEmergency={isEmergency}
        audioUrl={audioUrl}
        onCancel={cancelAlert}
        onConfirm={confirmEmergency}
      />
    </>
  );
}
