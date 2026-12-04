{
    const selectors = [
        `.z39Ete`,
        `li[role="menuitem"][data-key="10"]`,
        `li[role="menuitem"][data-key="13"]`,
        `li[role="menuitem"][data-key="14"]`,
        `span:has(li[role="menuitem"][data-key="13"]) + li[role="separator"]`,
        `.gb_Pe.gb_Oe[id="WWNEkf"]`
    ]

    purgeLLMElements()

    document.addEventListener("DOMContentLoaded", purgeLLMElements)
    window.addEventListener("load", purgeLLMElements)

    document.addEventListener("readystatechange", () => {
        if (!document.body) return

        let observer = new MutationObserver((mutations) => {
            purgeLLMElements()
        })

        observer.observe(document.body, { childList : true })
    })


    function purgeLLMElements() {
        for (const selector of selectors) {
            const elements = document.querySelectorAll(selector)

            for (const element of elements) {
                element.remove()
            }
        }
    }
}