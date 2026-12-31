import { useEffect, useRef } from 'react'

const clickedOutside = (e, dialog) => {
  const r = dialog.getBoundingClientRect()
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
}

// Native modal: the browser handles focus, Esc and making the page inert.
const Modal = ({ open, onClose, className = '', children, ...rest }) => {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && clickedOutside(e, ref.current) && ref.current.close()}
      data-lenis-prevent
      className={`modal ${className}`}
      {...rest}
    >
      {children}
    </dialog>
  )
}

export default Modal
