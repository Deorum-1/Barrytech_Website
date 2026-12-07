'use client'

import { useEffect } from 'react'

const BOTPRESS_BASE_URL =
  'https://vdk-viber-runtime-prod.bot.botpress.host'
const BOT_ID = '2ca42022-7700-4425-a8c7-2df7aca536ed'

export default function ChatWidget() {
  useEffect(() => {
    let mounted = true

    const stylesheet = document.createElement('link')
    stylesheet.rel = 'stylesheet'
    stylesheet.href = `${BOTPRESS_BASE_URL}/edge/webchat.css`
    document.head.appendChild(stylesheet)

    const positionStyles = document.createElement('style')
    positionStyles.id = 'barrytech-chat-position'
    positionStyles.textContent = `
      .vdk-edge.vdk-edge-mode-bubble,
      .vdk-edge.vdk-edge-mode-bubble.vdk-edge-left {
        right: 20px;
        left: auto;
        --webchat-color-text-on-accent: #fff;
        --webchat-color-icon-on-accent: #fff;
      }
      .vdk-edge.vdk-edge-mode-bubble:not(.vdk-edge-open) .vdk-edge-launcher {
        animation: barrytech-chat-pulse 2.8s ease-in-out infinite;
      }
      @keyframes barrytech-chat-pulse {
        0%, 100% {
          transform: scale(1);
          box-shadow: 0 4px 6px #0000001a;
        }
        50% {
          transform: scale(1.06);
          box-shadow: 0 8px 18px #00000030;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .vdk-edge.vdk-edge-mode-bubble:not(.vdk-edge-open) .vdk-edge-launcher {
          animation: none;
        }
      }
    `
    document.head.appendChild(positionStyles)

    const mountChat = () => {
      if (!mounted || !window.VdkEdgeWebchat) return

      fetch(`${BOTPRESS_BASE_URL}/edge/bots/${BOT_ID}/config`)
        .then((response) => {
          if (!response.ok) throw new Error('Chat configuration could not be loaded.')
          return response.json()
        })
        .then((config) => {
          if (!mounted) return
          window.VdkEdgeWebchat.mount({
            ...config.webchat,
            mode: 'bubble',
            baseUrl: BOTPRESS_BASE_URL,
            botId: BOT_ID,
          })
        })
        .catch((error) => console.error(error))
    }

    const existingScript = document.querySelector(
      `script[src="${BOTPRESS_BASE_URL}/edge/webchat.js"]`,
    )

    if (existingScript) {
      existingScript.addEventListener('load', mountChat)
      if (window.VdkEdgeWebchat) mountChat()
    } else {
      const script = document.createElement('script')
      script.src = `${BOTPRESS_BASE_URL}/edge/webchat.js`
      script.async = true
      script.onload = mountChat
      script.onerror = () => console.error('The BarryTech chat could not be loaded.')
      document.body.appendChild(script)
    }

    return () => {
      mounted = false
      stylesheet.remove()
      positionStyles.remove()
    }
  }, [])

  return null
}
