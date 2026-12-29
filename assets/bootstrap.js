import './vendor/bootstrap/js/src/collapse.ts'
import './vendor/bootstrap/js/src/tooltip.ts'

const copyText = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  textarea.remove()
}

const initCodeCopyButtons = () => {
  const blocks = document.querySelectorAll('.prose .highlight, .prose > pre')
  for (const block of blocks) {
    const pre = block.tagName === 'PRE' ? block : block.querySelector('pre')
    if (!pre) {
      continue
    }

    let container = block
    if (block.tagName === 'PRE') {
      container = document.createElement('div')
      container.className = 'highlight'
      block.parentNode.insertBefore(container, block)
      container.appendChild(block)
    }

    if (container.querySelector('.copy-code-btn')) {
      continue
    }

    container.classList.add('has-copy-btn')

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-code-btn'
    button.setAttribute('aria-label', 'Copy code')
    button.innerHTML = '<i class="bi bi-clipboard" aria-hidden="true"></i><span>Copy</span>'

    let resetTimer = null
    button.addEventListener('click', async () => {
      const code = pre.querySelector('code')
      const rawText = (code ? code.textContent : pre.textContent) || ''
      const text = rawText.replace(/\n$/, '')
      try {
        await copyText(text)
        button.classList.add('is-copied')
        button.setAttribute('aria-label', 'Copied')
        button.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i><span>Copied</span>'
        if (resetTimer) {
          clearTimeout(resetTimer)
        }
        resetTimer = setTimeout(() => {
          button.classList.remove('is-copied')
          button.setAttribute('aria-label', 'Copy code')
          button.innerHTML = '<i class="bi bi-clipboard" aria-hidden="true"></i><span>Copy</span>'
          resetTimer = null
        }, 2000)
      } catch {
        // Ignore clipboard permission errors
      }
    })

    container.appendChild(button)
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCodeCopyButtons)
} else {
  initCodeCopyButtons()
}
