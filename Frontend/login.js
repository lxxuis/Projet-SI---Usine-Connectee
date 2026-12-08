document.getElementById("loginBtn")
.addEventListener("click", connexion);

async function connexion() {

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    try {

        const response = await fetch(
            'http://localhost:3000/login',
            {
                method:'POST',

                headers:{
                    'Content-Type':'application/json'
                },

                body:JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data =
        await response.json();

        if(data.success){

            window.location.href =
            "automate.html";

        } else {

            document.getElementById(
                "messageErreur"
            ).innerText =
            "Adresse mail ou mot de passe incorrect";
        }

    } catch(error){

        console.error(error);

        document.getElementById(
            "messageErreur"
        ).innerText =
        "Erreur de connexion au serveur";
    }
}
