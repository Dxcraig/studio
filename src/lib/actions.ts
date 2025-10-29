'use server';

import {
  analyzeFallResponse,
  type FallResponseInput,
} from '@/ai/flows/fall-response-analysis';
import { generateEmergencyAudio, type EmergencyAudioInput } from '@/ai/flows/generate-emergency-audio';

// A map of predefined sensor data simulations for demonstration purposes.
const SENSOR_DATA_SIMULATIONS = {
  normal: JSON.stringify([
    { time: 0, acc: { x: 0.1, y: -9.8, z: 0.2 }, gyro: { x: 0, y: 0, z: 0 } },
    { time: 100, acc: { x: 0.2, y: -9.7, z: 0.1 }, gyro: { x: 5, y: -2, z: 3 } },
    { time: 200, acc: { x: 0.0, y: -9.8, z: 0.3 }, gyro: { x: -3, y: 1, z: -2 } },
    { time: 300, acc: { x: 1.5, y: -9.5, z: 0.5 }, gyro: { x: 20, y: -10, z: 15 } }, // walking
    { time: 400, acc: { x: -1.2, y: -9.9, z: 0.0 }, gyro: { x: -15, y: 8, z: -12 } },
  ]),
  sitting: JSON.stringify([
    { time: 0, acc: { x: 0.1, y: -9.8, z: 0.2 }, gyro: { x: 0, y: 0, z: 0 } },
    { time: 100, acc: { x: 0.5, y: -8.0, z: 3.0 }, gyro: { x: 10, y: 20, z: -5 } },
    { time: 200, acc: { x: 0.2, y: -5.0, z: 6.0 }, gyro: { x: -5, y: -10, z: 2 } },
    { time: 300, acc: { x: 0.1, y: -4.5, z: 8.5 }, gyro: { x: 0, y: 0, z: 0 } }, // sat down
    { time: 400, acc: { x: 0.1, y: -4.5, z: 8.5 }, gyro: { x: 0, y: 0, z: 0 } },
  ]),
  fall: JSON.stringify([
    { time: 0, acc: { x: 0.1, y: -9.8, z: 0.2 }, gyro: { x: 0, y: 0, z: 0 } },
    { time: 100, acc: { x: 2.5, y: -3.0, z: 1.5 }, gyro: { x: 80, y: -50, z: 90 } }, // start of fall
    { time: 150, acc: { x: -1.0, y: -0.5, z: -0.2 }, gyro: { x: 150, y: -100, z: 120 } }, // freefall
    { time: 200, acc: { x: 30.0, y: 25.0, z: -15.0 }, gyro: { x: -20, y: 30, z: -40 } }, // impact
    { time: 300, acc: { x: 0.1, y: 0.2, z: 0.1 }, gyro: { x: 0, y: 0, z: 0 } }, // motionless
    { time: 400, acc: { x: 0.0, y: 0.1, z: 0.0 }, gyro: { x: 0, y: 0, z: 0 } }, // motionless
  ]),
};

// This function simulates fetching sensor data and analyzing it.
// In a real application, this would receive real-time data from a device.
export async function checkFallStatus() {
  // Randomly select a simulation type.
  // This is weighted to make falls less frequent for a better demo experience.
  const simulationTypes = ['normal', 'normal', 'normal', 'sitting', 'fall', 'normal'];
  const randomType = simulationTypes[Math.floor(Math.random() * simulationTypes.length)] as keyof typeof SENSOR_DATA_SIMULATIONS;

  const sensorData = SENSOR_DATA_SIMULATIONS[randomType];

  const input: FallResponseInput = { sensorData };

  try {
    const result = await analyzeFallResponse(input);
    return { ...result, type: randomType };
  } catch (error) {
    console.error('Error in checkFallStatus:', error);
    return {
      isFall: false,
      confidence: 0,
      reason: 'Could not analyze sensor data.',
      type: randomType,
    };
  }
}

export async function getEmergencyAudio(input: EmergencyAudioInput) {
  try {
    const result = await generateEmergencyAudio(input);
    return result;
  } catch (error) {
    console.error('Error generating emergency audio:', error);
    return null;
  }
}
