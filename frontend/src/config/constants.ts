/**
 * Global application constants.
 */

export const ANIMATIONS = {
  SHAKE: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  },
  FADE_UP: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  },
  STAGGER: {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }
};

export const UI = {
  TOAST_DURATION: 3000,
  HAPTIC_COOLDOWN: 200,
  RATE_LIMIT_COOLDOWN: 2000,
  SKELETON_DELAY: 1200,
  SEARCH_DEBOUNCE_MS: 300
};

/** WalletConnect configuration. */
export const WC_CONFIG = {
  METADATA: {
    name: 'ChainStamp',
    description: 'Immutable timestamping on Bitcoin via Stacks',
    baseUrl: 'https://chainstamp.app',
    logoPath: '/logo.svg'
  },
  REQUIRED_NAMESPACES: {
    stacks: {
      chains: ['stacks:1'],
      methods: ['stx_getAddresses', 'stx_signTransaction', 'stx_callContract', 'stx_transferStx'],
      events: [],
    },
  }
};

/** Hash registry configuration. */
export const HASH_CONFIG = {
  ALGORITHM: 'SHA-256',
  MAX_LENGTH: 64,
  REGEX: /^[a-fA-F0-9]{64}$/
};

/** Number of microSTX in one STX. Used for fee conversions. */
export const MICROSTX_PER_STX = 1_000_000;

/** Maximum retries for failed blockchain API calls. */
export const MAX_API_RETRIES = 3;

/** Delay between API retry attempts in milliseconds. */
export const API_RETRY_DELAY = 1000;
