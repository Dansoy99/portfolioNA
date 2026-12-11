import {useEffect} from 'react';

/** Keep keyboard navigation within a dialog and restore the triggering control. */
export default function useDialogAccessibility(open) {
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const dialog = document.querySelector('[role="dialog"]');
    const controls = () => [...dialog.querySelectorAll('a[href],button,input,[tabindex="0"]')].filter(node => !node.disabled);
    controls()[0]?.focus();
    function handleKey(event) {
      if (event.key === 'Escape') dialog.querySelector('[aria-label="Close dialog"]')?.click();
      if (event.key !== 'Tab') return;
      const items = controls();
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {event.preventDefault(); last?.focus();}
      else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first?.focus();}
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', handleKey);
      if (previous?.isConnected) previous.focus();
    };
  }, [open]);
}
