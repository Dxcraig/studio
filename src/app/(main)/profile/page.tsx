import ProfileCard from '@/components/profile/profile-card';
import { initialProfile } from '@/app/data';
import { User } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <User className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">User Profile</h1>
          <p className="text-muted-foreground">
            Your personal and medical information.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-2xl">
        <ProfileCard initialProfile={initialProfile} />
      </div>
    </div>
  );
}
