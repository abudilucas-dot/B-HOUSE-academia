const photoViewer = document.querySelector('.photo-viewer')

if (typeof photoViewer.showModal === 'function') {
  const photos = [...document.querySelectorAll('.gallery [data-photo]')]
  const image = photoViewer.querySelector('img')
  const title = photoViewer.querySelector('[data-photo-title]')
  const count = photoViewer.querySelector('[data-photo-count]')
  let current = 0
  let opener

  function showPhoto(index) {
    current = (index + photos.length) % photos.length
    const photo = photos[current]
    image.src = photo.href
    image.alt = photo.dataset.photo
    title.textContent = photo.dataset.photo
    count.textContent = `${current + 1} de ${photos.length}`
  }

  for (const link of document.querySelectorAll('[data-photo]')) {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const index = photos.findIndex(photo => photo.href === link.href)
      if (index < 0) return

      event.preventDefault()
      opener = link
      showPhoto(index)
      photoViewer.showModal()
    })
  }

  photoViewer.querySelector('[data-photo-prev]').addEventListener('click', () => showPhoto(current - 1))
  photoViewer.querySelector('[data-photo-next]').addEventListener('click', () => showPhoto(current + 1))

  photoViewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1))
    }
  })

  photoViewer.addEventListener('click', event => {
    if (event.target !== photoViewer) return
    const bounds = photoViewer.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      photoViewer.close()
    }
  })

  photoViewer.addEventListener('close', () => opener?.focus({ preventScroll: true }))
}
