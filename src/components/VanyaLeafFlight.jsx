import React, {
  useEffect,
  useRef,
} from 'react'

function clamp(value, minimum, maximum) {
  return Math.min(
    Math.max(value, minimum),
    maximum
  )
}

function mix(start, end, progress) {
  return start + (end - start) * progress
}

function getLandingX({
  bounds,
  leafWidth,
  side,
  viewportWidth,
}) {
  const preferredX =
    side === 'right'
      ? bounds.right + leafWidth * 0.72
      : bounds.left - leafWidth * 0.72

  return clamp(
    preferredX,
    leafWidth * 0.65,
    viewportWidth - leafWidth * 0.65
  )
}

function getLeafSource(heading) {
  const colour = window
    .getComputedStyle(heading)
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

export default function VanyaLeafFlight() {
  const leafRef = useRef(null)

  useEffect(() => {
    const leaf = leafRef.current

    const logo = document.querySelector(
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
      !leaf ||
      !logo ||
      !footerLogo
    ) {
      return undefined
    }

    let animationFrame = null
    let layout = null

    const getSectionHeadings = () =>
      Array.from(
        document.querySelectorAll(
          'main > section'
        )
      )
        .map((section) =>
          section.querySelector(
            'h2, h3'
          )
        )
        .filter(Boolean)

    const measureLayout = () => {
      const headings =
        getSectionHeadings()

      if (
        headings.length === 0
      ) {
        layout = null
        return
      }

      const logoBounds =
        logo.getBoundingClientRect()

      const mobile =
        window.innerWidth < 640

      const leafWidth =
        mobile ? 28 : 44

      const viewportHeight =
        window.innerHeight

      const viewportWidth =
        window.innerWidth

      const stops =
        headings.map(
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
                  viewportHeight *
                    0.46,
                1
              )

            return {
              heading,
              side,

              leafSource:
                getLeafSource(
                  heading
                ),

              documentTop,

              centerOffset:
                bounds.height * 0.5,

              x: getLandingX({
                bounds,
                leafWidth,
                side,
                viewportWidth,
              }),

              arrivalScroll,
            }
          }
        )

      /*
       * Add the footer logo as the final
       * destination.
       */
      const footerBounds =
        footerLogo
          .getBoundingClientRect()

      const footerDocumentTop =
        footerBounds.top +
        window.scrollY

      stops.push({
        heading: footerLogo,
        side: 'footer',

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

            stops.at(-1)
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
                  nextStop
                    .arrivalScroll,
                  0.34
                )
              : Number
                  .POSITIVE_INFINITY
        }
      )

      layout = {
        startX:
          logoBounds.left +
          logoBounds.width * 0.19,

        startY:
          logoBounds.top +
          logoBounds.height * 0.4,

        viewportHeight,
        mobile,
        stops,
      }
    }

    const getLandingY = (
      stop
    ) =>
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
      scale: 0.82,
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
            ? 34
            : 24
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

        y: mix(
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
          firstFlight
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
        leaf.style.opacity = '0'
        return
      }

      const { stops } = layout
      const scroll = window.scrollY

      const firstStop =
        stops[0]

      const lastStop =
        stops[
          stops.length - 1
        ]

      let position
      let opacity = 1

      let leafSource =
        firstStop.leafSource

      /*
       * Initial flight from navbar.
       */
      if (
        scroll <
        firstStop.arrivalScroll
      ) {
        const progress = clamp(
          scroll /
            firstStop
              .arrivalScroll,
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
       * Footer landing and merge.
       */
      else if (
        scroll >=
        lastStop.arrivalScroll
      ) {
        position =
          positionAtStop(
            lastStop,
            scroll
          )

        leafSource =
          lastStop.leafSource

        if (lastStop.isFooter) {
          const mergeProgress =
            clamp(
              (
                scroll -
                lastStop
                  .arrivalScroll
              ) / 110,
              0,
              1
            )

          opacity =
            1 - mergeProgress

          position.scale =
            mix(
              0.82,
              0.56,
              mergeProgress
            )
        } else {
          const lastHeadingBounds =
            lastStop.heading
              .getBoundingClientRect()

          opacity =
            lastHeadingBounds.bottom >
              88 &&
            lastHeadingBounds.top <
              layout.viewportHeight
              ? 1
              : 0
        }
      }

      /*
       * All middle landings and flights.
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
            const progress =
              clamp(
                (
                  scroll -
                  currentStop
                    .departureScroll
                ) /
                  (
                    nextStop
                      .arrivalScroll -
                    currentStop
                      .departureScroll
                  ),
                0,
                1
              )

            const departureY =
              currentStop
                .documentTop -
              currentStop
                .departureScroll +
              currentStop
                .centerOffset

            position =
              positionDuringFlight({
                fromX:
                  currentStop.x,

                fromY:
                  departureY,

                toX:
                  nextStop.x,

                toY:
                  getLandingY(
                    nextStop
                  ),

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
        leaf.style.opacity = '0'
        return
      }

      if (
        leaf.dataset.source !==
        leafSource
      ) {
        leaf.src = leafSource

        leaf.dataset.source =
          leafSource
      }

      leaf.style.opacity =
        String(opacity)

      leaf.style.transform =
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

    const handleLayoutChange =
      () => {
        measureLayout()
        requestUpdate()
      }

    measureLayout()
    updateLeaf()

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
        window
          .cancelAnimationFrame(
            animationFrame
          )
      }
    }
  }, [])

  return (
    <img
      ref={leafRef}
      src="/assets/vanya-leaf-mark.png"
      alt=""
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-auto w-7 select-none opacity-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] will-change-transform sm:w-9 lg:w-11"
    />
  )
}