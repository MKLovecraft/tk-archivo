// ==UserScript==
// @name         TK Archivo - TikTok en calidad original
// @name:en      TK Archivo - TikTok downloader in original quality
// @namespace    tk-archivo
// @version      0.5.3
// @author       MKLovecraft
// @icon         data:image/png;base64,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
// @description  Botón para descargar videos de TikTok en calidad original, sin abrir pestañas, también desde las miniaturas de un perfil. Shift+clic: versión HD. Usa el servicio externo TikWM.
// @description:en Download button for TikTok videos in original quality, without opening tabs, also from profile thumbnails. Shift+click: HD version. Uses the third-party service TikWM.
// @license      MIT
// @homepageURL  https://github.com/MKLovecraft/tk-archivo
// @supportURL   https://github.com/MKLovecraft/tk-archivo/issues
// @downloadURL  https://raw.githubusercontent.com/MKLovecraft/tk-archivo/main/tk-archivo.user.js
// @updateURL    https://raw.githubusercontent.com/MKLovecraft/tk-archivo/main/tk-archivo.user.js
// @match        https://www.tiktok.com/*
// @match        https://tikwm.com/originalDownloader.html*
// @match        https://www.tikwm.com/originalDownloader.html*
// @grant        GM_openInTab
// @grant        GM_download
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        GM_registerMenuCommand
// @connect      tikwm.com
// @connect      tiktokcdn.com
// @connect      tiktokcdn-us.com
// @connect      tiktokcdn-eu.com
// @connect      tiktokv.com
// @connect      tiktokv.us
// @connect      *
// @noframes
// ==/UserScript==

/*
 * Privacidad: a TikWM solo se le manda el enlace público del video.
 * Este script nunca lee ni envía tu cookie "sessionid" ni ningún otro dato de tu cuenta.
 * Si TikWM pide una verificación, la completás vos en su pestaña: el script no la saltea.
 */
(function () {
    'use strict'

    const PAGE = 'https://www.tikwm.com/originalDownloader.html'
    const API = 'https://www.tikwm.com/api/'
    // pedidos de la calidad original: enviar tarea y consultar resultado
    const TASK_SUBMIT = API + 'video/task/submit'
    const TASK_RESULT = API + 'video/task/result'
    const TASK_LIMIT = 90000
    const POST_RE = /\/@([\w.-]*)\/(video|photo)\/(\d{15,22})/
    const HELP_AFTER = 25000 // avisar que mires la pestaña de TikWM
    const GIVE_UP = 180000
    const sleep = ms => new Promise(r => setTimeout(r, ms))
    const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 }

    const parsePost = url => {
        const m = String(url || '').match(POST_RE)
        return m && { user: m[1], sure: /[a-z0-9]/i.test(m[1]), type: m[2], id: m[3], url: `https://www.tiktok.com/@${m[1] || '_'}/${m[2]}/${m[3]}` }
    }
    const baseName = post => `tiktok_${post.user && post.user !== '_' ? '@' + post.user + '_' : ''}${post.id}`
    const gmDownload = (url, name) => new Promise((resolve, reject) => {
        GM_download({
            url, name,
            onload: () => resolve(),
            onerror: e => reject(new Error([e?.error, e?.details?.current || e?.details].filter(x => typeof x === 'string').join(' ') || 'falló la descarga')),
            ontimeout: () => reject(new Error('la descarga tardó demasiado'))
        })
    })
    const errorText = r => r?.error || r?.statusText || 'conexión rechazada'
    const badFile = (status, type) => status < 200 || status >= 300 || /^\s*(text\/|application\/json)/i.test(type || '')
    // Tampermonkey: leer de a pedazos, permite detectar descargas cortadas
    const fetchStream = (url) => new Promise((resolve, reject) => {
        let request, stall, started = false
        const fail = msg => { clearTimeout(stall); reject(new Error(msg)); try { request?.abort?.() } catch (e) { } }
        const alive = () => { clearTimeout(stall); stall = setTimeout(() => fail('sin datos por 60 s'), 60000) }
        alive()
        request = GM_xmlhttpRequest({
            method: 'GET', url, responseType: 'stream', nocache: true,
            onloadstart: async r => {
                const reader = r?.response?.getReader?.()
                if (!reader) return
                started = true
                try {
                    const header = n => (String(r.responseHeaders || '').match(new RegExp('^' + n + ':\\s*(.+)$', 'im')) || [])[1]?.trim()
                    const type = header('content-type')
                    if (badFile(r.status, type)) return fail(`HTTP ${r.status} ${type || ''}`)
                    const total = Number(header('content-length')) || 0
                    const chunks = []
                    let loaded = 0
                    for (;;) {
                        const { done, value } = await reader.read()
                        if (done) break
                        alive()
                        chunks.push(value)
                        loaded += value.byteLength
                    }
                    if (!loaded || (total && !header('content-encoding') && loaded < total)) return fail('llegó incompleto')
                    clearTimeout(stall)
                    resolve(new Blob(chunks, { type: 'video/mp4' }))
                } catch (e) { fail(e?.message || String(e)) }
            },
            onload: () => { if (!started) fail('modo stream no disponible') },
            onerror: r => fail(errorText(r)),
            ontimeout: () => fail('tardó demasiado')
        })
    })
    const fetchBlob = (url) => new Promise((resolve, reject) => GM_xmlhttpRequest({
        method: 'GET', url, responseType: 'blob', nocache: true, // sin copia en la caché del navegador
        onload: r => r.response?.size > 0 && !badFile(r.status, r.response.type)
            ? resolve(r.response)
            : reject(new Error(`HTTP ${r.status} ${r.response?.type || 'sin contenido'}`)),
        onerror: r => reject(new Error(errorText(r))),
        ontimeout: () => reject(new Error('tardó demasiado'))
    }))
    // Se guarda como una descarga normal de la página, así el navegador recuerda la última carpeta.
    // GM_download queda de respaldo: siempre propone la carpeta por defecto.
    async function download(url, name) {
        const is_tm = typeof GM_info !== 'undefined' && GM_info.scriptHandler === 'Tampermonkey'
        const methods = is_tm ? { stream: fetchStream, blob: fetchBlob } : { blob: fetchBlob }
        const log = { sitio: new URL(url).hostname, metodo: '', errores: [] }
        let blob
        for (const [key, method] of Object.entries(methods)) {
            try {
                blob = await method(url)
                log.metodo = key
                break
            } catch (e) { log.errores.push(key + ': ' + e.message) }
        }
        if (!blob) {
            console.warn('[TK] uso GM_download:', log)
            log.metodo = 'GM_download'
            GM_setValue('last_save', log)
            await gmDownload(url, name)
            return false
        }
        GM_setValue('last_save', log)
        const a = document.createElement('a')
        a.href = URL.createObjectURL(blob)
        a.download = name
        a.style.display = 'none'
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(a.href), 120000) // margen para elegir la carpeta
        return true
    }

    if (/(^|\.)tikwm\.com$/.test(location.hostname)) runOnTikwm()
    else runOnTiktok()

    // ------------------------------------------------------------------ TikWM
    async function runOnTikwm() {
        // solo actúa en pestañas abiertas por el script; si entrás a mano no toca nada
        let job_id = (location.hash.match(/^#tkjob=(\w+)$/) || [])[1]
        try {
            if (job_id) sessionStorage.setItem('tkjob', job_id)
            else job_id = sessionStorage.getItem('tkjob') // por si la verificación recargó la página
        } catch (e) { }
        if (!job_id) return
        const post = parsePost((await GM_getValue('job_' + job_id, null))?.url)
        if (!post) return
        const report = (state, msg = '') => GM_setValue('res_' + job_id, { state, msg, t: Date.now() })
        const deadline = Date.now() + GIVE_UP

        try {
            // 1) esperar el formulario (si hay verificación, aparece cuando la completás)
            let input, submit
            while (!(input && submit)) {
                if (Date.now() > deadline) throw new Error('no apareció el formulario de TikWM')
                input = document.querySelector('input[placeholder*="tiktok.com"]')
                submit = Array.from(document.querySelectorAll('button, input[type="submit"]')).find(b => /^\s*submit\s*$/i.test(b.textContent || b.value))
                if (!(input && submit)) await sleep(500)
            }
            // 2) cargar el enlace y enviar
            const findLinks = () => Array.from(document.querySelectorAll('a, button')).filter(el => el !== submit && /download|下载/i.test(el.textContent) && visible(el))
            const before = new Set(findLinks())
            const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value').set
            setter.call(input, post.url)
            input.dispatchEvent(new Event('input', { bubbles: true }))
            input.dispatchEvent(new Event('change', { bubbles: true }))
            submit.click()
            report('working')
            // 3) esperar el botón Download
            let target
            while (!target) {
                await sleep(700)
                if (Date.now() > deadline) throw new Error('TikWM no devolvió el video original')
                const fresh = findLinks().filter(el => !before.has(el) && !el.disabled)
                target = fresh.find(el => /original|source/i.test(el.textContent)) || fresh[0]
            }
            // 4) pasarle el enlace a la pestaña de TikTok; si no hay enlace, usar el botón de la página
            const href = target.tagName === 'A' && /^https?:/.test(target.href) && target.href.split('#')[0] !== location.href.split('#')[0] ? target.href : null
            if (!href) target.click()
            const seen = performance.getEntriesByType('resource').map(r => r.name.split('?')[0]).filter(u => /tikwm\.com\/.*(api|task|submit|result)/i.test(u))
            GM_setValue('seen_api', Array.from(new Set(seen)).slice(0, 20))
            if (href) report('link', href)
            else report('clicked')
        } catch (e) {
            console.error('[TK]', e)
            report('error', e.message)
        } finally {
            try { sessionStorage.removeItem('tkjob') } catch (e) { }
        }
    }

    // ----------------------------------------------------------------- TikTok
    function runOnTiktok() {
        const style = document.createElement('style')
        style.textContent = `
.tk-btn {border: 0; border-radius: 99px; cursor: pointer; color: #fff; background: rgba(0,0,0,.65); display: flex; align-items: center; justify-content: center; padding: 0;}
.tk-btn:hover, .tk-btn:focus-visible {background: #fe2c55;}
.tk-btn svg {width: 55%; height: 55%; pointer-events: none;}
.tk-btn.loading {background: #1da1f2;} .tk-btn.loading svg {animation: tk-pulse 1s ease-in-out infinite alternate;}
.tk-btn.done {background: #1a8f4c;} .tk-btn.failed {background: #b00020;}
@keyframes tk-pulse {from {opacity: .3;} to {opacity: 1;}}
.tk-main {position: fixed; width: 36px; height: 36px; z-index: 9999; opacity: .55; transition: opacity .15s;}
.tk-main[hidden] {display: none;}
.tk-main:hover, .tk-main:focus-visible, .tk-main.loading, .tk-main.done, .tk-main.failed {opacity: 1;}
.tk-grid {position: fixed; width: 34px; height: 34px; z-index: 9999;}
.tk-grid[hidden] {display: none;}
.tk-toast {position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); max-width: 80vw; padding: 10px 16px; border-radius: 8px; background: #222; color: #fff; font: 14px system-ui, sans-serif; z-index: 100000; cursor: pointer; box-shadow: 0 4px 16px rgba(0,0,0,.4);}
.tk-toast.error {background: #b00020;}`
        document.head.appendChild(style)

        const ICON = '<svg viewBox="0 0 24 24"><path d="M3,14 v5 q0,2 2,2 h14 q2,0 2,-2 v-5 M7,10 l4,4 q1,1 2,0 l4,-4 M12,3 v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
        const TIP = 'Descargar en calidad original (Shift+clic: HD rápido)'

        const toast = (msg, error) => {
            document.querySelector('.tk-toast')?.remove()
            const el = document.createElement('div')
            el.className = 'tk-toast' + (error ? ' error' : '')
            el.textContent = msg
            el.onclick = () => el.remove()
            document.body.appendChild(el)
            setTimeout(() => el.remove(), error ? 20000 : 7000)
        }
        const makeButton = (cls, getPost) => {
            const btn = document.createElement('button')
            btn.type = 'button'
            btn.className = 'tk-btn ' + cls
            btn.innerHTML = ICON
            btn.title = TIP
            btn.setAttribute('aria-label', TIP)
            btn.onclick = e => {
                e.preventDefault()
                e.stopPropagation()
                const post = getPost()
                if (!post) return toast('No pude identificar el video. Abrilo en su propia página, o usá el menú "Descargar desde un enlace".', true)
                enqueue(post, e.shiftKey, btn)
            }
            return btn
        }

        // --- cola: de a uno, para no saturar a TikWM
        let queue = Promise.resolve()
        const pending = new Set()
        const states = new Map() // id del video => loading / done / failed
        function paint(btn, id) {
            const state = states.get(id)
            for (const s of ['loading', 'done', 'failed']) btn.classList.toggle(s, s === state)
        }
        function enqueue(post, fast, btn) {
            if (pending.has(post.id)) return toast('Ese ya se está descargando.')
            pending.add(post.id)
            const setState = s => {
                if (s) states.set(post.id, s)
                else states.delete(post.id)
                place()
                paint(grid, hovered?.id)
            }
            setState('loading')
            queue = queue.then(async () => {
                try {
                    const msg = fast || post.type === 'photo' ? await viaApi(post) : await viaOriginal(post)
                    setState('done')
                    toast(msg)
                } catch (e) {
                    console.error('[TK]', e)
                    setState('failed')
                    toast('Error: ' + e.message + (fast || post.type === 'photo' ? '' : '. Con Shift+clic podés probar la versión HD.'), true)
                }
                pending.delete(post.id)
                setTimeout(() => { if (!pending.has(post.id)) setState() }, 5000)
                await sleep(1200)
            })
        }

        // --- calidad original: primero sin pestaña; si TikWM no responde así, con su página
        async function viaOriginal(post) {
            try {
                const msg = await viaTask(post)
                GM_setValue('last_direct', 'OK')
                return msg
            } catch (e) {
                console.warn('[TK] sin pestaña falló:', e)
                GM_setValue('last_direct', e.message)
                if (e.final) throw e
                toast('TikWM no aceptó la descarga directa; uso su página.')
                return viaPage(post)
            }
        }
        async function viaTask(post) {
            toast('Pidiendo la calidad original a TikWM…')
            const { task_id } = await tikwm('POST', TASK_SUBMIT, { url: post.url, web: 1 })
            if (!task_id) throw new Error('TikWM no dio número de tarea')
            const deadline = Date.now() + TASK_LIMIT
            while (Date.now() < deadline) {
                await sleep(1500)
                const task = await tikwm('GET', TASK_RESULT, { task_id })
                const src = task.detail?.play_url || task.detail?.download_url
                if (src) {
                    return await saveOriginal(post, new URL(src, API).href, handleOf(task.detail.author))
                }
                if (task.status === 3) throw Object.assign(new Error('TikWM no pudo conseguir el original de este video'), { final: true })
            }
            throw new Error('TikWM tardó demasiado')
        }
        const handleOf = author => {
            const h = typeof author === 'string' ? author : author?.unique_id || author?.uniqueId
            return /^[\w.-]+$/.test(h || '') ? h : null
        }
        async function saveOriginal(post, src, author) {
            let user = author || (post.sure ? post.user : null)
            if (!user) {
                // en el feed no siempre se ve de quién es: se lo preguntamos a TikWM
                try {
                    await sleep(1100)
                    user = handleOf((await tikwm('POST', API, { url: post.url }, true)).author)
                } catch (e) { console.warn('[TK] sin nombre de canal:', e) }
            }
            const normal = await download(src, baseName({ id: post.id, user: user || post.user }) + '_original.mp4')
            return 'Listo: calidad original descargada.' + (normal ? '' : ' (Con el método de respaldo: no recuerda la carpeta. Mirá el Informe técnico.)')
        }
        function tikwm(method, url, params, anonymous = false) {
            const query = new URLSearchParams(params).toString()
            return new Promise((resolve, reject) => GM_xmlhttpRequest({
                method,
                url: method === 'GET' ? url + '?' + query : url,
                anonymous,
                headers: method === 'POST' ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {},
                data: method === 'POST' ? query : undefined,
                timeout: 30000,
                onload: r => {
                    let json
                    try { json = JSON.parse(r.responseText) } catch (e) { return reject(new Error(`TikWM rechazó el pedido (HTTP ${r.status})`)) }
                    if (json.code === 0 && json.data) resolve(json.data)
                    else reject(new Error('TikWM: ' + (json.msg || 'sin datos')))
                },
                onerror: () => reject(new Error('no se pudo conectar con TikWM')),
                ontimeout: () => reject(new Error('TikWM no respondió'))
            }))
        }

        // --- plan B: página de TikWM en una pestaña de fondo
        async function viaPage(post) {
            const job_id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
            await GM_setValue('job_' + job_id, { url: post.url })
            let listener, help, limit
            let href
            try {
                const result = await new Promise((resolve, reject) => {
                    let tab, settled = false
                    const finish = (fn, value, close) => {
                        if (settled) return
                        settled = true
                        if (close) setTimeout(() => tab?.close?.(), 1500)
                        fn(value)
                    }
                    listener = GM_addValueChangeListener('res_' + job_id, (key, old, value) => {
                        if (value?.state === 'link') finish(resolve, { href: value.msg }, true)
                        else if (value?.state === 'clicked') finish(resolve, { msg: 'TikWM inició la descarga; revisá su pestaña.' })
                        else if (value?.state === 'error') finish(reject, new Error(value.msg))
                    })
                    help = setTimeout(() => toast('TikWM está tardando. Mirá su pestaña: puede estar pidiendo una verificación.'), HELP_AFTER)
                    limit = setTimeout(() => finish(reject, new Error('TikWM no respondió')), GIVE_UP + 60000)
                    tab = GM_openInTab(`${PAGE}#tkjob=${job_id}`, { active: false, insert: true })
                    if (tab) tab.onclose = () => setTimeout(() => finish(reject, new Error('se cerró la pestaña de TikWM antes de terminar')), 1000)
                })
                if (!result.href) return result.msg
                href = result.href
            } finally {
                clearTimeout(help)
                clearTimeout(limit)
                GM_removeValueChangeListener(listener)
                GM_deleteValue('job_' + job_id)
                GM_deleteValue('res_' + job_id)
            }
            return saveOriginal(post, href)
        }

        // --- HD rápido y fotos: API de TikWM
        async function viaApi(post) {
            const data = await tikwm('POST', API, { url: post.url, hd: 1 }, true) // sin cookies
            const abs = u => new URL(u, API).href
            const name = baseName({ user: handleOf(data.author) || post.user, id: post.id })
            if (Array.isArray(data.images) && data.images.length) {
                let failed = 0
                for (const [i, img] of data.images.entries()) {
                    const ext = (new URL(abs(img)).pathname.match(/\.(jpe?g|png|webp)$/i) || [])[1] || 'jpg'
                    try { await download(abs(img), `${name}_${i + 1}.${ext}`) } catch (e) { failed++; console.warn('[TK]', e) }
                }
                if (failed) throw new Error(`fallaron ${failed} de ${data.images.length} fotos`)
                return `Listo: ${data.images.length} fotos descargadas.`
            }
            const src = data.hdplay || data.play
            if (!src) throw new Error('TikWM no devolvió ningún video')
            await download(abs(src), `${name}_${data.hdplay ? 'hd' : 'sd'}.mp4`)
            return data.hdplay ? 'Listo: versión HD descargada.' : 'Listo, pero solo había calidad estándar.'
        }

        // --- qué video se está viendo
        function currentPost() {
            const from_url = parsePost(location.pathname)
            if (from_url) return from_url
            const mid = innerHeight / 2
            const distance = el => { const r = el.getBoundingClientRect(); return Math.abs((r.top + r.bottom) / 2 - mid) }
            const onScreen = el => { const r = el.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && r.top < innerHeight }
            const items = Array.from(document.querySelectorAll('article, [id^="xgwrapper-"]')).filter(onScreen).sort((a, b) => distance(a) - distance(b))
            for (const item of items.slice(0, 2)) {
                const link = parsePost(item.querySelector('a[href*="/video/"], a[href*="/photo/"]')?.href)
                if (link) return link
                const wrapper = item.matches('[id^="xgwrapper-"]') ? item : item.querySelector('[id^="xgwrapper-"]')
                const id = (wrapper?.id.match(/(\d{15,22})$/) || [])[1]
                const data = fromReact(item)
                if (data && (!id || data.id === id)) return data
                if (id) return Object.assign(parsePost(`/@${visibleAuthor(item)}/video/${id}`), { sure: false })
            }
            return null
        }
        function visibleAuthor(item) {
            const pick = root => Array.from(root.querySelectorAll('a[href*="/@"]')).filter(visible).map(a => (a.getAttribute('href').match(/\/@([\w.-]+)\/?(?:\?|$)/) || [])[1]).find(Boolean)
            return pick(item) || '_'
        }
        // plan B: los datos que React guarda en el propio elemento
        function fromReact(el) {
            try {
                const raw = el.wrappedJSObject || el
                const key = Object.keys(raw).find(k => k.startsWith('__reactFiber$'))
                let fiber = key && raw[key]
                for (let i = 0; fiber && i < 25; i++, fiber = fiber.return) {
                    const props = fiber.memoizedProps
                    const item = props && [props.item, props.itemStruct, props.video, props.data].find(x => x && /^\d{15,22}$/.test(x.id))
                    if (item) return parsePost(`/@${item.author?.uniqueId || '_'}/${item.imagePost ? 'photo' : 'video'}/${item.id}`)
                }
            } catch (e) { }
            return null
        }

        // --- botones
        const main = makeButton('tk-main', currentPost)
        main.hidden = true
        // elemento que se está viendo: el video más visible (sin contar las vistas previas de la grilla)
        const currentMedia = () => {
            if (/\/live(\/|$)/.test(location.pathname)) return null
            const area = el => {
                const r = el.getBoundingClientRect()
                return Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0))
            }
            const biggest = sel => Array.from(document.querySelectorAll(sel)).filter(el => !el.closest('a')).map(el => [area(el), el]).filter(x => x[0] > 40000).sort((a, b) => b[0] - a[0])[0]?.[1]
            return biggest('video') || biggest('article') || (/\/photo\/\d/.test(location.pathname) ? biggest('main img, [role="dialog"] img, .swiper img') : null)
        }
        // pega el botón a la esquina superior derecha del video
        function place() {
            const parent = document.fullscreenElement && document.fullscreenElement.tagName !== 'VIDEO' ? document.fullscreenElement : document.body
            if (main.parentNode !== parent) parent.appendChild(main)
            const media = currentMedia()
            main.hidden = !media
            if (!media) return
            const r = media.getBoundingClientRect()
            const top = Math.max(r.top, 0) + 12 + 'px'
            const left = Math.min(r.right, innerWidth) - 48 + 'px'
            if (main.style.top !== top) main.style.top = top
            if (main.style.left !== left) main.style.left = left
            paint(main, states.size ? currentPost()?.id : null)
        }
        let frame = 0
        const placeSoon = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; place() }) }
        addEventListener('scroll', placeSoon, { capture: true, passive: true })
        addEventListener('resize', placeSoon)
        document.addEventListener('fullscreenchange', placeSoon)
        setInterval(() => { if (!document.hidden) place() }, 400)

        place()

        // --- miniaturas: un único botón flotante sobre la que tiene el mouse.
        // No se modifica ni se agrega nada dentro de la grilla de TikTok.
        let hovered = null
        const grid = makeButton('tk-grid', () => hovered)
        grid.hidden = true
        document.body.appendChild(grid)
        const hideGrid = () => { grid.hidden = true; hovered = null }
        document.addEventListener('pointerover', e => {
            if (e.target === grid) return
            const link = e.target.closest?.('a[href*="/video/"], a[href*="/photo/"]')
            const post = link && parsePost(link.href)
            // la medida sale de la imagen, porque el enlace puede no tener alto propio
            const box = post && [link, ...link.querySelectorAll('img, video')].map(el => el.getBoundingClientRect()).sort((a, b) => b.width * b.height - a.width * a.height)[0]
            if (!box || box.width < 80 || box.height < 80 || !link.querySelector('img, video')) return hideGrid()
            hovered = post
            grid.style.top = Math.max(box.top, 0) + 8 + 'px'
            grid.style.left = Math.min(box.right, innerWidth) - 42 + 'px'
            grid.hidden = false
            paint(grid, post.id)
        }, true)
        addEventListener('scroll', hideGrid, { capture: true, passive: true })

        GM_registerMenuCommand('Informe técnico', async () => {
            prompt('Copiá este texto (Ctrl+C):', JSON.stringify({
                version: typeof GM_info !== 'undefined' ? GM_info.script?.version : '?',
                directa: await GM_getValue('last_direct', 'sin usar'),
                guardado: await GM_getValue('last_save', 'sin usar'),
                pedidos_de_la_pagina: await GM_getValue('seen_api', [])
            }))
        })
        GM_registerMenuCommand('Descargar desde un enlace', () => {
            const text = prompt('Pegá el enlace del video de TikTok (www.tiktok.com/@usuario/video/…):')
            if (!text) return
            const post = parsePost(text)
            if (post) enqueue(post, false, null)
            else toast('Ese enlace no sirve. Abrilo en el navegador y copiá la dirección completa.', true)
        })
    }
})()
