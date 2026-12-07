import { useRef } from 'react'
import './ImageLightbox.css'

function ImageLightbox({ src, alt, caption }) {

    const dialogRef = useRef(null)

    function openLightbox() {
        dialogRef.current.showModal()
    }

    function closeLightbox() {
        dialogRef.current.close()
    }

    return (
        <figure className="lightbox-figure">

            <button
                type="button"
                className="lightbox-trigger"
                onClick={openLightbox}
                aria-label={`Enlarge image: ${alt}`}
            >
                <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                />

                <span className="lightbox-expand">
                    ⤢
                </span>
            </button>

            {caption && (
                <figcaption>{caption}</figcaption>
            )}

            <dialog
                ref={dialogRef}
                className="lightbox-dialog"
                aria-label={alt}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closeLightbox()
                    }
                }}
            >

                <div className="lightbox-content">

                    <button
                        type="button"
                        className="lightbox-close"
                        onClick={closeLightbox}
                        aria-label="Close enlarged image"
                    >
                        ×
                    </button>

                    <img src={src} alt={alt} />

                    {caption && (
                        <p>{caption}</p>
                    )}

                </div>

            </dialog>

        </figure>
    )
}

export default ImageLightbox