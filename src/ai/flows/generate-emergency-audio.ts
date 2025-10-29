'use server';

/**
 * @fileOverview Generates an emergency audio message using Text-to-Speech.
 *
 * - generateEmergencyAudio - A function that creates an audio alert.
 * - EmergencyAudioInput - The input type for the audio generation.
 * - EmergencyAudioOutput - The return type for the audio generation.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';
import wav from 'wav';

const EmergencyAudioInputSchema = z.object({
  location: z.string().describe('The user\'s location as a string.'),
});
export type EmergencyAudioInput = z.infer<typeof EmergencyAudioInputSchema>;

const EmergencyAudioOutputSchema = z.object({
  media: z.string().describe("The generated audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."),
});
export type EmergencyAudioOutput = z.infer<typeof EmergencyAudioOutputSchema>;

export async function generateEmergencyAudio(input: EmergencyAudioInput): Promise<EmergencyAudioOutput> {
  return generateEmergencyAudioFlow(input);
}

const generateEmergencyAudioFlow = ai.defineFlow(
  {
    name: 'generateEmergencyAudioFlow',
    inputSchema: EmergencyAudioInputSchema,
    outputSchema: EmergencyAudioOutputSchema,
  },
  async ({ location }) => {
    const prompt = `Emergency alert. A fall has been detected. ${location}`;

    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt,
    });

    if (!media) {
      throw new Error('No media returned from TTS model.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    async function toWav(
      pcmData: Buffer,
      channels = 1,
      rate = 24000,
      sampleWidth = 2
    ): Promise<string> {
      return new Promise((resolve, reject) => {
        const writer = new wav.Writer({
          channels,
          sampleRate: rate,
          bitDepth: sampleWidth * 8,
        });

        const bufs: Buffer[] = [];
        writer.on('error', reject);
        writer.on('data', (d) => bufs.push(d));
        writer.on('end', () => resolve(Buffer.concat(bufs).toString('base64')));
        writer.write(pcmData);
        writer.end();
      });
    }

    const wavBase64 = await toWav(audioBuffer);

    return {
      media: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);