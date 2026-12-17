import { useEffect, useRef, type MouseEvent, type ReactNode, type SyntheticEvent } from "react";
import "../styles/Modal.css";

interface ModalProps {
    onClose: () => void;
    children: ReactNode;
}

function Modal({ onClose, children }: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    
    const handleClick = (e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    // Escape fires "cancel". Handle it here instead of listening to "close":
    // the effect cleanup below calls dialog.close(), and in StrictMode (which
    // mounts, cleans up and re-mounts effects) that queued "close" event would
    // call onClose and unmount the modal right after it opened.
    const handleCancel = (e: SyntheticEvent<HTMLDialogElement>) => {
        e.preventDefault();
        onClose();
    };

    useEffect(() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open)
            dialog.showModal();
        return () => dialog?.close();
    }, []);

    return (
        <dialog 
            ref={dialogRef} 
            className="modal" 
            onCancel={handleCancel}
            onClick={handleClick}
        >
            <div className="modal-panel">
                <button
                    type="button"
                    className="modal-close"
                    aria-label="Close"
                    onClick={onClose}
                >
                    X
                </button>
                {children}
            </div>
        </dialog>
    );
}

export default Modal;
