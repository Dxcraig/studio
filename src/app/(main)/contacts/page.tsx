import ContactsManager from '@/components/contacts/contacts-manager';
import { initialContacts } from '@/app/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function ContactsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Users className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Emergency Contacts</h1>
          <p className="text-muted-foreground">
            Manage who gets notified in an emergency.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your Contacts</CardTitle>
          <CardDescription>
            These people will receive an SMS with your location if a fall is detected and you don't respond.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContactsManager initialContacts={initialContacts} />
        </CardContent>
      </Card>
    </div>
  );
}
