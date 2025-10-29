import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HeartPulse, ShieldOff, ShieldCheck } from 'lucide-react';

interface MonitoringPanelProps {
  isMonitoring: boolean;
  onToggleMonitoring: () => void;
}

export default function MonitoringPanel({
  isMonitoring,
  onToggleMonitoring,
}: MonitoringPanelProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HeartPulse className="h-6 w-6" />
          </div>
          <div>
            <CardTitle>Fall Detection</CardTitle>
            <CardDescription>
              {isMonitoring ? 'Active background monitoring' : 'Monitoring is off'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-6 text-center">
        <div
          className={`flex h-32 w-32 items-center justify-center rounded-full transition-colors ${
            isMonitoring ? 'bg-green-100' : 'bg-muted'
          }`}
        >
          {isMonitoring ? (
            <ShieldCheck className="h-16 w-16 text-green-600" />
          ) : (
            <ShieldOff className="h-16 w-16 text-muted-foreground" />
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {isMonitoring
            ? 'FallSentinel is actively monitoring for falls in the background.'
            : 'Press the button to start monitoring for falls.'}
        </p>
        <Button
          size="lg"
          className="w-full text-lg"
          onClick={onToggleMonitoring}
          variant={isMonitoring ? 'secondary' : 'default'}
        >
          {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
        </Button>
      </CardContent>
    </Card>
  );
}
