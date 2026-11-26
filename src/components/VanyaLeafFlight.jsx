import React, {
  useEffect,
  useRef,
} from 'react'

function clamp(
  value,
  minimum,
  maximum
) {
  return Math.min(
    Math.max(value, minimum),
    maximum
  )
}

function mix(
  start,
  end,
  progress
) {
  return (
    start +
    (end - start) * progress
  )
}

function getLeafSource(element) {
  const colour = window
    .getComputedStyle(element)
    .color

  const channels =
    colour.match(/[\d.]+/g)

  if (
    !channels ||
    channels.length < 3
  ) {
    return '/assets/vanya-leaf-mark.png'
  }

  const [red, green, blue] =
    channels.map(Number)

  const brightness =
    red * 0.299 +
    green * 0.587 +
    blue * 0.114

  return brightness < 155
    ? '/assets/vanya-leaf-mark-green.png'
    : '/assets/vanya-leaf-mark.png'
}

function getDesktopLandingX({
  bounds,
  containerWidth,
  side,
  viewportWidth,
}) {
  const preferredX =
    side === 'right'
      ? bounds.right +
        containerWidth * 0.52
      : bounds.left -
        containerWidth * 0.52

  return clamp(
    preferredX,
    containerWidth / 2 + 6,
    viewportWidth -
      containerWidth / 2 -
      6
  )
}

function getFooterPosition({
  footerLogo,
  mobile,
}) {
  const bounds =
    footerLogo.getBoundingClientRect()

  return {
    x:
      bounds.left +
      bounds.width * 0.19,

    y:
      bounds.top +
      bounds.height * 0.4,

    rotation: 0,

    scale:
      mobile ? 0.86 : 0.82,
  }
}

export default function VanyaLeafFlight() {
  const leafButtonRef = useRef(null)
  const leafImageRef = useRef(null)

  useEffect(() => {
    const leafButton =
      leafButtonRef.current

    const leafImage =
      leafImageRef.current

    const headerLogo =
      document.querySelector(
        '[data-vanya-logo]'
      )

    const footerLogo =
      document.querySelector(
        '[data-vanya-footer-logo]'
      )

    const reducedMotionQuery =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      )

    if (
      !leafButton ||
      !leafImage ||
      !headerLogo ||
      !footerLogo
    ) {
      return undefined
    }

    let animationFrame = null
    let layout = null

    const findSectionHeadings = () => {
      const sections = Array.from(
        document.querySelectorAll(
          'main > section'
        )
      )

      return sections.flatMap(
        (section) => {
          const mainHeadings =
            Array.from(
              section.querySelectorAll(
                'h2'
              )
            )

          if (
            mainHeadings.length > 0
          ) {
            return mainHeadings
          }

          const fallbackHeading =
            section.querySelector('h3')

          return fallbackHeading
            ? [fallbackHeading]
            : []
        }
      )
    }

    const measureLayout = () => {
      const headings =
        findSectionHeadings()

      if (
        headings.length === 0
      ) {
        layout = null
        return
      }

      const mobile =
        window.innerWidth < 640

      const viewportWidth =
        window.innerWidth

      const viewportHeight =
        window.innerHeight

      const containerWidth =
        mobile ? 48 : 60

      const headerLogoBounds =
        headerLogo
          .getBoundingClientRect()

      const stops = headings.map(
        (heading, index) => {
          const bounds =
            heading
              .getBoundingClientRect()

          const documentTop =
            bounds.top +
            window.scrollY

          const side =
            index % 2 === 0
              ? 'right'
              : 'left'

          const arrivalScroll =
            Math.max(
              documentTop -
                viewportHeight * 0.46,
              1
            )

          /*
           * The clickable container can sit
           * partly outside the phone screen.
           * The visible leaf remains inside
           * while staying away from text.
           */
          const mobileX =
            side === 'right'
              ? viewportWidth - 14
              : 14

          return {
            element: heading,

            leafSource:
              getLeafSource(heading),

            documentTop,

            /*
             * The mobile leaf lands above
             * the main heading and eyebrow.
             */
            centerOffset:
              mobile
                ? -68
                : bounds.height * 0.5,

            x:
              mobile
                ? mobileX
                : getDesktopLandingX({
                    bounds,
                    containerWidth,
                    side,
                    viewportWidth,
                  }),

            arrivalScroll,
          }
        }
      )

      const footerBounds =
        footerLogo
          .getBoundingClientRect()

      const footerDocumentTop =
        footerBounds.top +
        window.scrollY

      const previousStop =
        stops[stops.length - 1]

      stops.push({
        element: footerLogo,

        leafSource:
          '/assets/vanya-leaf-mark.png',

        documentTop:
          footerDocumentTop,

        centerOffset:
          footerBounds.height * 0.4,

        x:
          footerBounds.left +
          footerBounds.width * 0.19,

        arrivalScroll:
          Math.max(
            footerDocumentTop -
              viewportHeight * 0.46,

            previousStop
              .arrivalScroll + 1
          ),

        isFooter: true,
      })

      stops.forEach(
        (stop, index) => {
          const nextStop =
            stops[index + 1]

          stop.departureScroll =
            nextStop
              ? mix(
                  stop.arrivalScroll,
                  nextStop.arrivalScroll,
                  mobile ? 0.28 : 0.34
                )
              : Number
                  .POSITIVE_INFINITY
        }
      )

      const measuredStartY =
        headerLogoBounds.top +
        headerLogoBounds.height * 0.4

      layout = {
        mobile,

        startX:
          headerLogoBounds.left +
          headerLogoBounds.width * 0.19,

        startY:
          Math.max(
            mobile ? 30 : 36,
            measuredStartY
          ),

        stops,
      }
    }

    const getLandingY = (stop) =>
      stop.documentTop -
      stop.arrivalScroll +
      stop.centerOffset

    const positionAtStop = (
      stop,
      scroll
    ) => ({
      x: stop.x,

      y:
        stop.documentTop -
        scroll +
        stop.centerOffset,

      rotation: 0,

      scale:
        layout.mobile
          ? 0.86
          : 0.82,
    })

    const positionDuringFlight = ({
      fromX,
      fromY,
      toX,
      toY,
      progress,
      mobile,
      firstFlight = false,
    }) => {
      const waveCount =
        firstFlight ? 4 : 3

      const rotationCount =
        firstFlight ? 5 : 4

      const movementAmount =
        mobile
          ? firstFlight
            ? 24
            : 15
          : firstFlight
            ? 95
            : 68

      const sideMovement =
        Math.sin(
          progress *
            Math.PI *
            waveCount
        ) *
        movementAmount *
        (
          firstFlight
            ? 1 -
              progress * 0.55
            : 1
        )

      return {
        x:
          mix(
            fromX,
            toX,
            progress
          ) +
          sideMovement,

        y:
          mix(
            fromY,
            toY,
            progress
          ),

        rotation:
          Math.sin(
            progress *
              Math.PI *
              rotationCount
          ) *
          (
            firstFlight
              ? 18
              : 15
          ),

        scale:
          mobile
            ? mix(
                0.82,
                0.9,
                progress
              )
            : firstFlight
              ? mix(
                  0.72,
                  1,
                  progress
                )
              : mix(
                  0.82,
                  0.9,
                  progress
                ),
      }
    }

    const updateLeaf = () => {
      animationFrame = null

      if (
        !layout ||
        reducedMotionQuery.matches
      ) {
        leafButton.style.opacity =
          '0'

        return
      }

      const scroll =
        window.scrollY

      const { stops } =
        layout

      const firstStop =
        stops[0]

      const lastStop =
        stops[stops.length - 1]

      let position = null
      let opacity = 1

      let leafSource =
        firstStop.leafSource

      /*
       * Initial flight from the navbar.
       */
      if (
        scroll <
        firstStop.arrivalScroll
      ) {
        const progress = clamp(
          scroll /
            firstStop.arrivalScroll,
          0,
          1
        )

        position =
          positionDuringFlight({
            fromX:
              layout.startX,

            fromY:
              layout.startY,

            toX:
              firstStop.x,

            toY:
              getLandingY(
                firstStop
              ),

            progress,

            mobile:
              layout.mobile,

            firstFlight: true,
          })

        opacity = clamp(
          scroll / 28,
          0,
          1
        )
      }

      /*
       * Final footer landing.
       */
      else if (
        scroll >=
        lastStop.arrivalScroll
      ) {
        position =
          getFooterPosition({
            footerLogo,
            mobile:
              layout.mobile,
          })

        leafSource =
          lastStop.leafSource

        const mergeProgress =
          clamp(
            (
              scroll -
              lastStop.arrivalScroll
            ) / 150,
            0,
            1
          )

        opacity =
          1 - mergeProgress

        position.scale =
          mix(
            layout.mobile
              ? 0.86
              : 0.82,
            0.56,
            mergeProgress
          )
      }

      /*
       * Middle landings and flights.
       */
      else {
        for (
          let index = 0;
          index <
          stops.length - 1;
          index += 1
        ) {
          const currentStop =
            stops[index]

          const nextStop =
            stops[index + 1]

          if (
            scroll >=
              currentStop
                .arrivalScroll &&
            scroll <
              currentStop
                .departureScroll
          ) {
            position =
              positionAtStop(
                currentStop,
                scroll
              )

            leafSource =
              currentStop
                .leafSource

            break
          }

          if (
            scroll >=
              currentStop
                .departureScroll &&
            scroll <
              nextStop
                .arrivalScroll
          ) {
            const flightLength =
              nextStop.arrivalScroll -
              currentStop
                .departureScroll

            const progress =
              flightLength > 0
                ? clamp(
                    (
                      scroll -
                      currentStop
                        .departureScroll
                    ) /
                      flightLength,
                    0,
                    1
                  )
                : 1

            const departureY =
              currentStop.documentTop -
              currentStop
                .departureScroll +
              currentStop.centerOffset

            let targetX =
              nextStop.x

            let targetY =
              getLandingY(nextStop)

            if (nextStop.isFooter) {
              const footerPosition =
                getFooterPosition({
                  footerLogo,
                  mobile:
                    layout.mobile,
                })

              targetX =
                footerPosition.x

              targetY =
                footerPosition.y
            }

            position =
              positionDuringFlight({
                fromX:
                  currentStop.x,

                fromY:
                  departureY,

                toX:
                  targetX,

                toY:
                  targetY,

                progress,

                mobile:
                  layout.mobile,
              })

            leafSource =
              progress < 0.5
                ? currentStop
                    .leafSource
                : nextStop
                    .leafSource

            break
          }
        }
      }

      if (!position) {
        leafButton.style.opacity =
          '0'

        return
      }

      if (
        leafImage.dataset.source !==
        leafSource
      ) {
        leafImage.src =
          leafSource

        leafImage.dataset.source =
          leafSource
      }

      leafButton.style.opacity =
        String(opacity)

      leafButton.style.transform =
        `translate3d(${position.x}px, ${position.y}px, 0) ` +
        'translate(-50%, -50%) ' +
        `rotate(${position.rotation}deg) ` +
        `scale(${position.scale})`
    }

    const requestUpdate = () => {
      if (
        animationFrame !== null
      ) {
        return
      }

      animationFrame =
        window.requestAnimationFrame(
          updateLeaf
        )
    }

    const handleLayoutChange = () => {
      measureLayout()
      requestUpdate()
    }

    const resizeObserver =
      typeof ResizeObserver !==
      'undefined'
        ? new ResizeObserver(
            handleLayoutChange
          )
        : null

    measureLayout()
    updateLeaf()

    resizeObserver?.observe(
      document.body
    )

    resizeObserver?.observe(
      footerLogo
    )

    window.addEventListener(
      'scroll',
      requestUpdate,
      {
        passive: true,
      }
    )

    window.addEventListener(
      'resize',
      handleLayoutChange
    )

    window.addEventListener(
      'load',
      handleLayoutChange
    )

    reducedMotionQuery
      .addEventListener(
        'change',
        requestUpdate
      )

    document.fonts?.ready.then(
      handleLayoutChange
    )

    return () => {
      resizeObserver?.disconnect()

      window.removeEventListener(
        'scroll',
        requestUpdate
      )

      window.removeEventListener(
        'resize',
        handleLayoutChange
      )

      window.removeEventListener(
        'load',
        handleLayoutChange
      )

      reducedMotionQuery
        .removeEventListener(
          'change',
          requestUpdate
        )

      if (
        animationFrame !== null
      ) {
        window.cancelAnimationFrame(
          animationFrame
        )
      }
    }
  }, [])

  const openAskVanya = () => {
    window.dispatchEvent(
      new CustomEvent(
        'open-ask-vanya'
      )
    )
  }

  return (
    <button
      ref={leafButtonRef}
      type="button"
      onClick={openAskVanya}
      data-vanya-flying-leaf
      aria-label="Open Ask Vanya guided assistant"
      title="Ask Vanya"
      className="fixed left-0 top-0 z-[60] flex h-12 w-12 items-center justify-center overflow-visible rounded-full bg-transparent p-0 opacity-0 outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:h-[54px] sm:w-[54px] lg:h-[60px] lg:w-[60px]"
    >
      <img
        ref={leafImageRef}
        src="/assets/vanya-leaf-mark.png"
        alt=""
        aria-hidden="true"
        className="h-auto w-8 select-none object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] sm:w-9 lg:w-11"
      />
    </button>
  )
}