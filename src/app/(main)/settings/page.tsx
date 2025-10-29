import { Settings } from 'lucide-react';
import SettingsForm from '@/components/settings/settings-form';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Settings className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and application preferences.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl">
        <SettingsForm />
      </div>
    </div>
  );
}
