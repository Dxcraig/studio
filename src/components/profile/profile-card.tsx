'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { UserProfile } from '@/lib/types';
import { Edit, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface ProfileCardProps {
  initialProfile: UserProfile;
}

export default function ProfileCard({ initialProfile }: ProfileCardProps) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');


  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: 'Profile Updated',
      description: 'Your information has been saved successfully.',
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border">
             {userAvatar && (
                <AvatarImage
                  src={userAvatar.imageUrl}
                  alt={userAvatar.description}
                  data-ai-hint={userAvatar.imageHint}
                />
              )}
            <AvatarFallback className="text-xl">
              {profile.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">{profile.name}</CardTitle>
            <CardDescription>
              This information is crucial for emergency responders.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 pt-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            {isEditing ? (
              <Input id="name" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})}/>
            ) : (
              <p className="text-lg font-medium">{profile.name}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="dob">Date of Birth</Label>
            {isEditing ? (
              <Input id="dob" type="date" value={profile.dob} onChange={(e) => setProfile({...profile, dob: e.target.value})}/>
            ) : (
              <p className="text-lg font-medium">{profile.dob}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bloodType">Blood Type</Label>
          {isEditing ? (
            <Input id="bloodType" value={profile.bloodType} onChange={(e) => setProfile({...profile, bloodType: e.target.value})}/>
          ) : (
            <p className="text-lg font-medium">{profile.bloodType}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="medicalConditions">Allergies & Medical Conditions</Label>
          {isEditing ? (
            <Textarea
              id="medicalConditions"
              value={profile.medicalConditions}
              onChange={(e) => setProfile({...profile, medicalConditions: e.target.value})}
              placeholder="e.g. Penicillin allergy, Asthma"
            />
          ) : (
            <p className="text-md min-h-[60px] rounded-md border bg-muted px-3 py-2 text-muted-foreground">
              {profile.medicalConditions || 'None specified'}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="medications">Current Medications</Label>
          {isEditing ? (
            <Textarea
              id="medications"
              value={profile.medications}
               onChange={(e) => setProfile({...profile, medications: e.target.value})}
              placeholder="e.g. Inhaler, Lisinopril"
            />
          ) : (
            <p className="text-md min-h-[60px] rounded-md border bg-muted px-3 py-2 text-muted-foreground">
              {profile.medications || 'None specified'}
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter className="border-t px-6 py-4">
        {isEditing ? (
          <div className="flex w-full justify-end gap-2">
            <Button variant="outline" onClick={() => { setIsEditing(false); setProfile(initialProfile); }}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" /> Save Changes
            </Button>
          </div>
        ) : (
          <Button className="ml-auto" onClick={() => setIsEditing(true)}>
            <Edit className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
