import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { ActivityLogEntry } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface ActivityLogProps {
  log: ActivityLogEntry[];
}

export default function ActivityLog({ log }: ActivityLogProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
        <CardDescription>
          Recent events from the fall detection system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[380px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Time</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {log.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center">
                    No activity yet. Start monitoring to see events.
                  </TableCell>
                </TableRow>
              ) : (
                log.map((entry) => (
                  <TableRow
                    key={entry.id}
                    className={cn(entry.isFall && 'bg-destructive/10')}
                  >
                    <TableCell className="font-medium text-muted-foreground">
                      {entry.timestamp}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={entry.isFall ? 'destructive' : 'secondary'}
                        className="gap-1.5"
                      >
                        {entry.isFall ? (
                           <AlertTriangle className="h-3 w-3" />
                        ) : (
                          <CheckCircle className="h-3 w-3" />
                        )}
                        {entry.event}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{entry.details}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
