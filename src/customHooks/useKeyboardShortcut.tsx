import { useEffect } from 'react';
import { useNavigate } from 'react-router';

interface KeyboardShortcutOptions {
  /**
   * Keys that must be pressed one after another, in this order
   * Example: ['n', 'f', 't']
   */
  keyCombination: string[];
  /**
   * Path to navigate to when the shortcut is triggered
   * Example: '/training'
   */
  targetPath: string;
  /**
   * Whether the Ctrl key must be pressed
   * @default false
   */
  withCtrl?: boolean;
  /**
   * Whether the Alt key must be pressed
   * @default false
   */
  withAlt?: boolean;
  /**
   * Whether the Shift key must be pressed
   * @default false
   */
  withShift?: boolean;
  /**
   * Callback function to execute before navigation
   */
  onTrigger?: () => void;
}

// Max time between two keys of the same sequence
const SEQUENCE_TIMEOUT_MS = 1200;
const MODIFIER_KEYS = ['shift', 'control', 'alt', 'meta'];

/**
 * Custom hook for handling keyboard shortcuts with navigation.
 * Keys must be pressed in the given order (T → F → N is not N → F → T).
 * @param options Configuration options for the keyboard shortcut
 */
export const useKeyboardShortcut = (options: KeyboardShortcutOptions): void => {
  const {
    keyCombination,
    targetPath,
    withCtrl = false,
    withAlt = false,
    withShift = false,
    onTrigger,
  } = options;

  const navigate = useNavigate();
  // Joined string keeps the effect stable when callers pass a new array literal
  const combination = keyCombination.join(',');

  useEffect(() => {
    const expected = combination.split(',').map((key) => key.toLowerCase());
    let buffer: string[] = [];
    let lastKeyTime = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      // Ignore shortcuts while the user is typing in a field
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      ) {
        buffer = [];
        return;
      }

      const key = e.key.toLowerCase();
      if (MODIFIER_KEYS.includes(key)) return;

      const now = Date.now();
      if (now - lastKeyTime > SEQUENCE_TIMEOUT_MS) buffer = [];
      lastKeyTime = now;
      buffer = [...buffer, key].slice(-expected.length);

      const sequenceMatched =
        buffer.length === expected.length &&
        expected.every((expectedKey, index) => buffer[index] === expectedKey);

      const modifierConditionsMet =
        (!withCtrl || e.ctrlKey) &&
        (!withAlt || e.altKey) &&
        (!withShift || e.shiftKey);

      if (sequenceMatched && modifierConditionsMet) {
        buffer = [];
        onTrigger?.();
        navigate(targetPath);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate, combination, targetPath, withCtrl, withAlt, withShift, onTrigger]);
};
