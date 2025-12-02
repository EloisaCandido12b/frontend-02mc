const button = document.querySelector("button")
button.addEventListener("click", login)

async function login (event) {
    event.preventDefault()
    const email = document.querySelector("#email").value
    const password = document.querySelector("#password").value

    if (email === "" || password === "") {
        alert("Preencha todas as informacoes!")
        return
    }

    const user = {
        email,
        password
    }

    const response = await fetch("https://backend-02mc-eloisa.vercel.app//login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ user })
    }).then(response => response.json())

    if (response.message) {
        alert(response.message)
        window.location.reload()
        return
    }

    const {id, name} = response

    sessionStorage.setItem("user", JSON.stringify({ id, name }))

    alert("Login realizado com sucesso.")

    window.location.href = "../index.html"
}
