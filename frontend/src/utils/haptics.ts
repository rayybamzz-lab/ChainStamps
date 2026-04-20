/** Haptic feedback type definitions for consistent tactile interactions. */
export const HAPTIC_PATTERNS = {
    light: 10,
    medium: 20,
    heavy: 50,
    success: [10, 30, 10],
    error: [50, 50, 50]
};

export type HapticType = 'light' | 'medium' | 'heavy' | 'error' | 'success';

/**
 * Triggers haptic feedback on supported devices.
 * Uses the Web Vibration API to provide sensory cues for user interactions.
 *
 * @param type - The intensity/pattern of the vibration.
 */
export const triggerHaptic = (type: HapticType): void => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
        switch (type) {
            case 'light':
                navigator.vibrate(HAPTIC_PATTERNS.light);
                break;
            case 'medium':
                navigator.vibrate(HAPTIC_PATTERNS.medium);
                break;
            case 'heavy':
                navigator.vibrate(HAPTIC_PATTERNS.heavy);
                break;
            case 'success':
                navigator.vibrate(HAPTIC_PATTERNS.success);
                break;
            case 'error':
                navigator.vibrate(HAPTIC_PATTERNS.error);
                break;
            default:
                navigator.vibrate(HAPTIC_PATTERNS.light);
        }
    }
};
