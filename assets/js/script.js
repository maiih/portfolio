tsParticles.load("tsparticles", {
    "fullScreen": {
        "enable": true,
        "zIndex": -1
    },
    "particles": {
        "number": {
            "value": 80, 
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#ffffff" 
        },
        "shape": {
            "type": "circle"
        },
        "opacity": {
            "value": 0.5,
            "random": false
        },
        "size": {
            "value": 3,
            "random": true
        },
        "line_linked": {
            "enable": true,
            "distance": 150, // Distância para conectar as linhas
            "color": "#ffffff",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2, // Velocidade de movimento das partículas
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false
        }
    },
    "interactivity": {
    // Define a área onde a interação do mouse será detectada.
    "detect_on": "window", 

    // Define os eventos que ativam a interatividade.
    "events": {

        // Configura o que acontece quando o mouse passa por cima da animação.
        "onhover": {
            "enable": true, // Ativa a interação ao passar o mouse.
            "mode": "grab",  // Define o modo de interação como "grab" (agarrar).
                            // Este modo cria linhas entre o cursor e as partículas próximas.
        },

        // Configura o que acontece quando você clica na animação.
        "onclick": {
            "enable": true, // Ativa a interação ao clicar.
            "mode": "push"  // Define o modo como "push" (empurrar/adicionar).
                            // Este modo adiciona novas partículas onde você clica.
        },

        "resize": true
    },

    // Define os detalhes de como cada "modo" de interação funciona.
    "modes": {
        // Configurações para o modo "grab".
        "grab": {
            "distance": 140, // A distância em que o mouse "agarra" as partículas.
            "line_opacity": 1 // A opacidade da linha que aparece.
        },

        // Configurações para o modo "push".
        "push": {
            "particles_nb": 4 // O número de partículas a serem adicionadas a cada clique.
        }
    }
}
});

const form = document.querySelector(".formcontato");
const message = document.getElementById("form-message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: { 'Accept': 'application/json' }
  });
  if (response.ok) {
    message.textContent = "Mensagem enviada com sucesso!";
    form.reset();
  } else {
    message.textContent = "Ocorreu um erro. Tente novamente";
  }

   setTimeout(() => {
    message.textContent = "";
  }, 5000);

});

document.addEventListener('DOMContentLoaded', function() {

    const navbar = document.querySelector('nav');
    const introSection = document.getElementById('introducao');

    function handleScroll() {
        const introSectionHeight = introSection.offsetHeight;
        if (window.scrollY > introSectionHeight - 80) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);

});