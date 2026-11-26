import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Home,
  Leaf,
  RefreshCcw,
  ShieldCheck,
  X,
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'

import {
  askVanyaNodes,
  askVanyaProductGroups,
} from '../data/askVanyaData'

const WHATSAPP_URL =
  'https://wa.me/917907662508'

const BUSINESS_EMAIL =
  'business@vanyaecoproducts.in'

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-[#edf3ed]/90 px-4 py-4">
      {[0, 1, 2].map((item) => (
        <span
          key={item}
          className="h-2 w-2 animate-bounce rounded-full bg-green-700/60"
          style={{
            animationDelay:
              `${item * 120}ms`,
          }}
        />
      ))}
    </div>
  )
}

export default function AskVanya() {
  const navigate = useNavigate()

  const dialogRef = useRef(null)
  const leafLabelRef = useRef(null)
  const flyingLeafRef = useRef(null)
  const typingTimerRef = useRef(null)
  const labelTimerRef = useRef(null)
  const labelFrameRef = useRef(null)

  const [isOpen, setIsOpen] =
    useState(false)

  const [
    showLeafLabel,
    setShowLeafLabel,
  ] = useState(false)

  const [currentNode, setCurrentNode] =
    useState('welcome')

  const [history, setHistory] =
    useState([])

  const [lastChoice, setLastChoice] =
    useState('')

  const [isTyping, setIsTyping] =
    useState(false)

  const node =
    askVanyaNodes[currentNode] ||
    askVanyaNodes.welcome

  const visibleChoices =
    useMemo(() => {
      const productGroup =
        node.productGroup
          ? askVanyaProductGroups[
              node.productGroup
            ] || []
          : []

      const productChoices =
        productGroup.map(
          (product) => ({
            label: product.label,
            product: product.slug,
          })
        )

      return [
        ...productChoices,
        ...(node.choices || []),
      ]
    }, [node])

  const resetConversation =
    useCallback(() => {
      if (typingTimerRef.current) {
        window.clearTimeout(
          typingTimerRef.current
        )
      }

      setCurrentNode('welcome')
      setHistory([])
      setLastChoice('')
      setIsTyping(false)
    }, [])

  const openAssistant =
    useCallback(() => {
      resetConversation()
      setShowLeafLabel(false)
      setIsOpen(true)
    }, [resetConversation])

  const closeAssistant =
    useCallback(() => {
      if (typingTimerRef.current) {
        window.clearTimeout(
          typingTimerRef.current
        )
      }

      setIsTyping(false)
      setIsOpen(false)
    }, [])

  /*
   * Connect the assistant to the
   * animated Vanya leaf button.
   */
  useEffect(() => {
    const flyingLeaf =
      document.querySelector(
        '[data-vanya-flying-leaf]'
      )

    flyingLeafRef.current =
      flyingLeaf

    const handleOpenAssistant = () => {
      openAssistant()
    }

    window.addEventListener(
      'open-ask-vanya',
      handleOpenAssistant
    )

    return () => {
      window.removeEventListener(
        'open-ask-vanya',
        handleOpenAssistant
      )
    }
  }, [openAssistant])

  /*
   * Show the compact label after
   * scrolling stops.
   */
  useEffect(() => {
    if (isOpen) {
      setShowLeafLabel(false)
      return undefined
    }

    const showLabelAfterPause = () => {
      if (labelTimerRef.current) {
        window.clearTimeout(
          labelTimerRef.current
        )
      }

      setShowLeafLabel(false)

      labelTimerRef.current =
        window.setTimeout(() => {
          const flyingLeaf =
            flyingLeafRef.current

          const leafOpacity =
            Number.parseFloat(
              flyingLeaf?.style.opacity ||
                '0'
            )

          if (leafOpacity > 0.25) {
            setShowLeafLabel(true)
          }
        }, 320)
    }

    const initialTimer =
      window.setTimeout(() => {
        showLabelAfterPause()
      }, 1000)

    window.addEventListener(
      'scroll',
      showLabelAfterPause,
      {
        passive: true,
      }
    )

    window.addEventListener(
      'resize',
      showLabelAfterPause
    )

    return () => {
      window.clearTimeout(
        initialTimer
      )

      if (labelTimerRef.current) {
        window.clearTimeout(
          labelTimerRef.current
        )
      }

      window.removeEventListener(
        'scroll',
        showLabelAfterPause
      )

      window.removeEventListener(
        'resize',
        showLabelAfterPause
      )
    }
  }, [isOpen])

  /*
   * Position the compact label beside
   * the leaf.
   *
   * It is hidden near headings and
   * when the footer becomes visible.
   */
  useEffect(() => {
    if (
      !showLeafLabel ||
      isOpen
    ) {
      return undefined
    }

    const updateLabelPosition = () => {
      labelFrameRef.current = null

      const flyingLeaf =
        flyingLeafRef.current

      const label =
        leafLabelRef.current

      if (!flyingLeaf || !label) {
        return
      }

      const leafBounds =
        flyingLeaf
          .getBoundingClientRect()

      const leafOpacity =
        Number.parseFloat(
          flyingLeaf.style.opacity ||
            '0'
        )

      const footerLogo =
        document.querySelector(
          '[data-vanya-footer-logo]'
        )

      const footerBounds =
        footerLogo
          ?.getBoundingClientRect()

      const footerIsVisible =
        Boolean(
          footerBounds &&
          footerBounds.top <
            window.innerHeight &&
          footerBounds.bottom > 0
        )

      const leafCenterY =
        leafBounds.top +
        leafBounds.height / 2

      const headings = Array.from(
        document.querySelectorAll(
          'main h2'
        )
      )

      const leafIsNearHeading =
        headings.some((heading) => {
          const headingBounds =
            heading
              .getBoundingClientRect()

          const headingCenterY =
            headingBounds.top +
            headingBounds.height / 2

          return (
            Math.abs(
              headingCenterY -
                leafCenterY
            ) < 120
          )
        })

      if (
        leafOpacity <= 0.25 ||
        footerIsVisible ||
        leafIsNearHeading
      ) {
        label.style.opacity = '0'
        label.style.pointerEvents =
          'none'

        return
      }

      label.style.opacity = '1'
      label.style.pointerEvents =
        'auto'

      const leafIsOnRight =
        leafBounds.left >
        window.innerWidth / 2

      label.style.top =
        `${leafCenterY}px`

      if (leafIsOnRight) {
        label.style.left =
          `${Math.max(
            10,
            leafBounds.left - 4
          )}px`

        label.style.transform =
          'translate(-100%, -50%)'
      } else {
        label.style.left =
          `${Math.min(
            window.innerWidth - 10,
            leafBounds.right + 4
          )}px`

        label.style.transform =
          'translate(0, -50%)'
      }
    }

    const requestLabelUpdate = () => {
      if (
        labelFrameRef.current !== null
      ) {
        return
      }

      labelFrameRef.current =
        window.requestAnimationFrame(
          updateLabelPosition
        )
    }

    updateLabelPosition()

    window.addEventListener(
      'scroll',
      requestLabelUpdate,
      {
        passive: true,
      }
    )

    window.addEventListener(
      'resize',
      requestLabelUpdate
    )

    return () => {
      window.removeEventListener(
        'scroll',
        requestLabelUpdate
      )

      window.removeEventListener(
        'resize',
        requestLabelUpdate
      )

      if (
        labelFrameRef.current !== null
      ) {
        window.cancelAnimationFrame(
          labelFrameRef.current
        )
      }
    }
  }, [showLeafLabel, isOpen])

  /*
   * Lock the page behind the assistant
   * and support the Escape key.
   */
  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    const previousOverflow =
      document.body.style.overflow

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeAssistant()
      }
    }

    document.body.style.overflow =
      'hidden'

    document.addEventListener(
      'keydown',
      handleEscape
    )

    window.setTimeout(() => {
      dialogRef.current?.focus()
    }, 20)

    return () => {
      document.body.style.overflow =
        previousOverflow

      document.removeEventListener(
        'keydown',
        handleEscape
      )
    }
  }, [isOpen, closeAssistant])

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) {
        window.clearTimeout(
          typingTimerRef.current
        )
      }

      if (labelTimerRef.current) {
        window.clearTimeout(
          labelTimerRef.current
        )
      }

      if (
        labelFrameRef.current !== null
      ) {
        window.cancelAnimationFrame(
          labelFrameRef.current
        )
      }
    }
  }, [])

  const moveToNode = (
    nextNode,
    choiceLabel
  ) => {
    if (!askVanyaNodes[nextNode]) {
      return
    }

    if (typingTimerRef.current) {
      window.clearTimeout(
        typingTimerRef.current
      )
    }

    setHistory((previous) => [
      ...previous,
      currentNode,
    ])

    setLastChoice(choiceLabel)
    setIsTyping(true)

    typingTimerRef.current =
      window.setTimeout(() => {
        setCurrentNode(nextNode)
        setIsTyping(false)
      }, 450)
  }

  const goBack = () => {
    if (
      history.length === 0 ||
      isTyping
    ) {
      return
    }

    const previousNode =
      history[history.length - 1]

    setHistory((previous) =>
      previous.slice(0, -1)
    )

    setCurrentNode(previousNode)
    setLastChoice('')
    setIsTyping(false)
  }

  const restart = () => {
    resetConversation()
  }

  const goToWebsiteTop = () => {
    closeAssistant()

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      })
    }

    if (
      window.location.pathname !== '/'
    ) {
      navigate('/')

      window.setTimeout(
        scrollToTop,
        180
      )

      return
    }

    window.setTimeout(
      scrollToTop,
      80
    )
  }

  const openProduct = (slug) => {
    closeAssistant()
    navigate(`/product/${slug}`)
  }

  const openWhatsApp = () => {
    window.open(
      WHATSAPP_URL,
      '_blank',
      'noopener,noreferrer'
    )
  }

  const openEmail = () => {
    window.location.href =
      `mailto:${BUSINESS_EMAIL}`
  }

  const openSection = (
    sectionId
  ) => {
    closeAssistant()

    const scrollToSection = () => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    }

    if (
      window.location.pathname !== '/'
    ) {
      navigate('/')

      window.setTimeout(
        scrollToSection,
        180
      )

      return
    }

    window.setTimeout(
      scrollToSection,
      80
    )
  }

  const handleChoice = (
    choice
  ) => {
    if (isTyping) {
      return
    }

    if (choice.product) {
      openProduct(choice.product)
      return
    }

    if (choice.section) {
      openSection(choice.section)
      return
    }

    if (
      choice.action === 'whatsapp'
    ) {
      openWhatsApp()
      return
    }

    if (
      choice.action === 'email'
    ) {
      openEmail()
      return
    }

    if (choice.target) {
      moveToNode(
        choice.target,
        choice.label
      )
    }
  }

  const isExternalChoice = (
    choice
  ) =>
    Boolean(
      choice.product ||
        choice.section ||
        choice.action
    )

  return (
    <>
      {/* Compact label beside flying leaf */}
      {showLeafLabel && !isOpen && (
        <button
          ref={leafLabelRef}
          type="button"
          onClick={openAssistant}
          aria-label="Open Ask Vanya guided assistant"
          className="fixed z-[90] flex items-center gap-1.5 whitespace-nowrap rounded-full border border-green-400/25 bg-[#07140c]/90 px-2 py-1 text-[9px] font-semibold text-white opacity-0 shadow-[0_8px_22px_rgba(0,0,0,0.28)] backdrop-blur-md transition-opacity duration-200 hover:border-green-400/50 hover:bg-[#0b2113] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500 sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-[11px]"
        >
          <span>
            Ask Vanya
          </span>

          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />

            <span className="relative inline-flex h-full w-full rounded-full bg-green-400" />
          </span>
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-stretch justify-center bg-black/25 p-0 backdrop-blur-[1px] sm:items-center sm:p-6">
          {/* Background close area */}
          <button
            type="button"
            aria-label="Close Ask Vanya"
            onClick={closeAssistant}
            className="absolute inset-0 cursor-default"
          />

          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-vanya-title"
            tabIndex="-1"
            className="relative z-10 flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden bg-[#f8f5ed]/95 shadow-[0_30px_100px_rgba(0,0,0,0.35)] outline-none backdrop-blur-xl sm:h-auto sm:max-h-[82vh] sm:max-w-[430px] sm:rounded-[1.75rem] sm:border sm:border-white/20"
          >
            {/* Assistant header */}
            <header className="relative shrink-0 overflow-hidden bg-[#07140c]/95 px-5 pb-5 pt-[max(1rem,env(safe-area-inset-top))] text-white backdrop-blur-xl sm:px-6 sm:pt-4">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-green-500/10 blur-2xl"
              />

              <div className="relative flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-green-400/25 bg-green-500/10">
                    <img
                      src="/assets/vanya-leaf-mark.png"
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-8 object-contain"
                    />
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2
                        id="ask-vanya-title"
                        className="truncate text-lg font-bold"
                        style={{
                          fontFamily:
                            '"Raleway", sans-serif',
                        }}
                      >
                        Ask Vanya
                      </h2>

                      <span className="h-2 w-2 shrink-0 rounded-full bg-green-400" />
                    </div>

                    <p className="mt-0.5 truncate text-xs text-green-100/70">
                      Guided product and brand
                      assistance
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={goToWebsiteTop}
                    aria-label="Go to website home"
                    title="Website home"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                  >
                    <Home
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={closeAssistant}
                    aria-label="Close Ask Vanya"
                    title="Close"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                  >
                    <X
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <div className="relative mt-4 flex items-center gap-2 text-xs text-green-100/70">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-green-400"
                  aria-hidden="true"
                />

                Choose a topic. No personal
                information is stored.
              </div>
            </header>

            {/* Conversation area */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5">
              {lastChoice && (
                <div className="mb-4 flex justify-end">
                  <div className="max-w-[86%] rounded-2xl rounded-tr-md bg-[#1f5a35] px-4 py-3 text-sm leading-6 text-white shadow-sm">
                    {lastChoice}
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dce9dd] text-[#245c38]">
                  <Leaf
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </span>

                <div className="min-w-0 flex-1">
                  {isTyping ? (
                    <TypingIndicator />
                  ) : (
                    <>
                      <div className="rounded-2xl rounded-tl-md border border-[#234c31]/10 bg-white/90 px-4 py-4 shadow-sm backdrop-blur-sm">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#39734d]">
                          {node.eyebrow}
                        </p>

                        <p className="mt-2 text-sm leading-6 text-[#3f4d43] sm:text-[15px]">
                          {node.message}
                        </p>
                      </div>

                      <div className="mt-4 space-y-2">
                        {visibleChoices.map(
                          (
                            choice,
                            index
                          ) => {
                            const external =
                              isExternalChoice(
                                choice
                              )

                            return (
                              <button
                                key={`${choice.label}-${index}`}
                                type="button"
                                onClick={() =>
                                  handleChoice(
                                    choice
                                  )
                                }
                                className={`group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 ${
                                  choice.featured
                                    ? 'border-green-600/30 bg-[#e9f2ea]/90 text-[#214d30] hover:border-green-600/50 hover:bg-[#dfecdf]'
                                    : choice.secondary
                                      ? 'border-[#234c31]/10 bg-transparent text-[#667268] hover:bg-white/80'
                                      : 'border-[#234c31]/10 bg-white/85 text-[#2f4034] shadow-sm backdrop-blur-sm hover:-translate-y-0.5 hover:border-green-600/30 hover:text-[#205933] hover:shadow-md'
                                }`}
                              >
                                <span>
                                  {
                                    choice.label
                                  }
                                </span>

                                {external ? (
                                  <ExternalLink
                                    className="h-4 w-4 shrink-0 text-green-700/70 transition-transform group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <ArrowRight
                                    className="h-4 w-4 shrink-0 text-green-700/70 transition-transform group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            )
                          }
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Assistant footer */}
            <footer className="shrink-0 border-t border-[#234c31]/10 bg-white/80 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:px-5 sm:pb-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={
                    history.length === 0 ||
                    isTyping
                  }
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[#45604c] transition hover:bg-[#edf3ed] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft
                    className="h-4 w-4"
                    aria-hidden="true"
                  />

                  Back
                </button>

                <button
                  type="button"
                  onClick={restart}
                  disabled={
                    currentNode ===
                      'welcome' ||
                    isTyping
                  }
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[#45604c] transition hover:bg-[#edf3ed] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <RefreshCcw
                    className="h-4 w-4"
                    aria-hidden="true"
                  />

                  Start again
                </button>
              </div>

              <p className="mt-2 text-center text-[11px] leading-5 text-[#788279]">
                Ask Vanya provides guided
                information. The Vanya team
                confirms prices, availability
                and individual requirements.
              </p>
            </footer>
          </section>
        </div>
      )}
    </>
  )
}