(function () {

  const scriptTag = document.currentScript
  const basePath = scriptTag.src.substring(0, scriptTag.src.lastIndexOf('/'))

  const STYLE_URL = basePath + '/surat-pernyataan-ri-widget.css'
  const WIDGET_URL = basePath + '/surat-pernyataan-ri-widget.iife.js'

  function loadScript(scriptSrc, styleSrc, selector, config) {

    // buat Container
    const container = document.createElement('div')
    scriptTag.parentNode.insertBefore(container, scriptTag)

    // load CSS
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = styleSrc
    document.head.appendChild(link)

    // load JS
    const script = document.createElement('script')
    script.src = scriptSrc

    script.onload = function () {
      window.SuratPernyataanRIWidget.mount(selector, config)
    }

    document.body.appendChild(script)
  }

  function mount(selector, config) {
    const container = document.createElement('div')
    scriptTag.parentNode.insertBefore(container, scriptTag)

    loadScript(WIDGET_URL, STYLE_URL, selector, config)
  }

  window.SuratPernyataanRIWidgetLoader = {
    mount: mount
  }

})()