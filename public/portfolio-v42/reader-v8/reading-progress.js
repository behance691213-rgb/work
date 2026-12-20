(() => {
  const bar = document.querySelector('body > header.review > .reading-progress')

  const root = document.scrollingElement || document.documentElement
  let frame = 0, previous = -1
  function paint() {
    frame = 0
    const distance = root.scrollHeight - root.clientHeight
    const y = Math.max(0, root.scrollTop)
    const value = distance <= 0 || y <= 0 ? 0 : y >= distance - 0.5 ? 1 : y / distance
    document.dispatchEvent(new CustomEvent('readframe',{detail:{y:Math.min(y,Math.max(distance,0)),value}}))
    if (value === previous) return
    previous = value
    if(bar) bar.style.transform = 'scaleX(' + value + ')'
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint)
  }
  for (const event of ['scroll', 'resize', 'pageshow', 'load']) {
    window.addEventListener(event, schedule, {passive:true})
  }
  document.addEventListener('toggle', schedule, true)
  window.visualViewport?.addEventListener('resize', schedule)
  document.fonts?.ready.then(schedule)
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    observer.observe(document.documentElement)
  }
  paint()
})()
