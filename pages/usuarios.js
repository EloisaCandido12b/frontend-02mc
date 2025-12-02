const main = document.querySelector("main")


async function buscarUsuarios() {
    const response = await fetch("https://backend-02mc-eloisa.vercel.app/")
    const users = await response.json()

    users.forEach(user => {
        main.innerHTML += `
        <section>
            <h2>Nome: ${user.name}</h2>
            <p>Idade: ${user.age} anos</p>
            <p>E-mail: ${user.email}</p>
        </section>
        `
    })
}

buscarUsuarios()