const contactsButton = document.querySelector('.banner-footer-button')
const contactsDialog = document.querySelector('.banner-footer-dialog')
const closeButton = contactsDialog?.querySelector('.banner-footer-dialog-close')

contactsButton?.addEventListener('click', () => contactsDialog?.showModal())
closeButton?.addEventListener('click', () => contactsDialog?.close())
