'use client';

import { useState, useEffect, useRef } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Siren, Phone, MessageSquareWarning, Volume2 } from 'lucide-react';

interface FallDetectedDialogProps {
  isOpen: boolean;
  isEmergency: boolean;
  audioUrl: string | null;
  onCancel: () => void;
  onConfirm: () => void;
}

const COUNTDOWN_SECONDS = 15;

export default function FallDetectedDialog({
  isOpen,
  isEmergency,
  audioUrl,
  onCancel,
  onConfirm,
}: FallDetectedDialogProps) {
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isOpen && !isEmergency) {
      setCountdown(COUNTDOWN_SECONDS);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timer);
            onConfirm();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isOpen, isEmergency, onConfirm]);

  useEffect(() => {
    if (audioUrl && audioRef.current) {
      audioRef.current.src = audioUrl;
      audioRef.current.play().catch(e => console.error("Audio play failed", e));
    }
  }, [audioUrl]);
  
  const progress = (countdown / COUNTDOWN_SECONDS) * 100;

  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent className="max-w-md text-center">
        <AlertDialogHeader>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
            <Siren className="h-12 w-12 text-destructive" />
          </div>
          <AlertDialogTitle className="mt-4 text-2xl font-bold">
            {isEmergency ? 'Emergency Alert Sent' : 'Fall Detected!'}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-md mt-2 text-muted-foreground">
            {isEmergency
              ? 'Emergency services and your contacts have been notified with your location.'
              : `Are you okay? An emergency alert will be sent automatically in...`}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {!isEmergency && (
          <div className="my-4">
            <div className="relative h-20 w-20 mx-auto">
              <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle
                  className="stroke-current text-gray-200"
                  strokeWidth="8"
                  cx="50"
                  cy="50"
                  r="42"
                  fill="transparent"
                ></circle>
                <circle
                  className="stroke-current text-destructive transition-all duration-1000 ease-linear"
                  strokeWidth="8"
                  strokeDasharray={`${(progress * 264) / 100}, 264`}
                  strokeLinecap="round"
                  cx="50"
                  cy="50"
                  r="42"
                  fill="transparent"
                  transform="rotate(-90 50 50)"
                ></circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold">{countdown}</span>
              </div>
            </div>
          </div>
        )}
        
        {isEmergency && (
          <div className="my-6 space-y-4">
            <div className="flex items-center gap-4 rounded-lg border p-4">
               <Phone className="h-6 w-6 text-primary" />
               <div>
                  <p className="font-semibold">Calling Emergency Services</p>
                  <p className="text-sm text-muted-foreground">Stay on the line if possible.</p>
               </div>
            </div>
             <div className="flex items-center gap-4 rounded-lg border p-4">
               <MessageSquareWarning className="h-6 w-6 text-primary" />
               <div>
                  <p className="font-semibold">Notifying Contacts</p>
                  <p className="text-sm text-muted-foreground">An SMS with your location has been sent.</p>
               </div>
            </div>
            {audioUrl && (
              <div className="flex items-center gap-4 rounded-lg border p-4">
                <Volume2 className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">Playing Emergency Message</p>
                  <p className="text-sm text-muted-foreground">An automated message is being played.</p>
                  <audio ref={audioRef} controls className="mt-2 w-full" />
                </div>
              </div>
            )}
          </div>
        )}

        <AlertDialogFooter className="sm:justify-center gap-4">
          <Button
            size="lg"
            variant="outline"
            onClick={onCancel}
            className="w-full text-lg"
          >
            {isEmergency ? 'I\'m Okay Now' : 'I\'m Okay / Cancel'}
          </Button>
          {!isEmergency && (
             <Button
                size="lg"
                variant="destructive"
                onClick={onConfirm}
                className="w-full text-lg"
             >
                <Siren className="mr-2 h-5 w-5" />
                Get Help Now
             </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
