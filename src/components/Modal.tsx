import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';

interface ModalProps {
  title: string;
  subtitle: string;
  /** For tables and other wide content. */
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
}

/** Native modal dialog: the browser traps focus and gives it back on close. */
export function Modal({ title, subtitle, wide, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={wide ? 'modal modal-wide' : 'modal'}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <h2 id={titleId} className="page-title">{title}</h2>
      <p className="page-subtitle">{subtitle}</p>
      {children}
    </dialog>
  );
}
