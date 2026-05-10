const buttonstatus = document.querySelectorAll("[btn-status]")
console.log(buttonstatus)
const url = new URL(window.location)
buttonstatus.forEach(button => {
    button.addEventListener("click", () => {
        const status = button.getAttribute("btn-status")
        if (status) {
            url.searchParams.set("status", status)
        } else {
            url.searchParams.delete("status")
        }
        window.location.href = url.href
        console.log(url.href)
    })
});