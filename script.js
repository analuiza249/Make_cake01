
const receitas = {

    cenoura: {
        titulo: "Bolo de cenoura",

        ingredientes: [
            "3 cenouras médias picadas",
            "3 ovos",
            "1 xícara de óleo",
            "2 xícaras de açúcar",
            "2 xícaras de farinha de trigo",
            "1 colher de sopa de fermento em pó",
            "1 pitada de sal"
        ],

        preparo: [
            "Preaqueça o forno a 180 °C.",
            "No liquidificador, bata as cenouras, os ovos e o óleo.",
            "Acrescente o açúcar e bata novamente.",
            "Transfira para uma tigela e adicione a farinha aos poucos.",
            "Acrescente o fermento e misture delicadamente.",
            "Despeje em uma forma untada e enfarinhada.",
            "Asse por aproximadamente 35 a 45 minutos."
        ]
    },

    chocolate: {
        titulo: "Bolo de chocolate",

        ingredientes: [
            "2 xícaras de farinha de trigo",
            "1 e 1/2 xícara de açúcar",
            "1 xícara de chocolate em pó",
            "3 ovos",
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "1 colher de sopa de fermento em pó"
        ],

        preparo: [
            "Preaqueça o forno a 180 °C.",
            "Em uma tigela, misture os ovos, o açúcar e o óleo.",
            "Acrescente o leite e o chocolate em pó.",
            "Adicione a farinha aos poucos e misture bem.",
            "Coloque o fermento e mexa delicadamente.",
            "Despeje em uma forma untada.",
            "Asse por aproximadamente 35 a 40 minutos."
        ]
    },

    coco: {
        titulo: "Bolo de coco",

        ingredientes: [
            "2 xícaras de farinha de trigo",
            "1 e 1/2 xícara de açúcar",
            "3 ovos",
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "1 xícara de coco ralado",
            "1 colher de sopa de fermento em pó"
        ],

        preparo: [
            "Preaqueça o forno a 180 °C.",
            "Misture os ovos, o açúcar e o óleo.",
            "Acrescente o leite e o coco ralado.",
            "Adicione a farinha aos poucos.",
            "Misture até formar uma massa homogênea.",
            "Acrescente o fermento delicadamente.",
            "Coloque em uma forma untada e asse por 35 a 40 minutos."
        ]
    },

    churros: {
        titulo: "Bolo de churros",

        ingredientes: [
            "2 xícaras de farinha de trigo",
            "1 e 1/2 xícara de açúcar",
            "3 ovos",
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "1 colher de sopa de canela em pó",
            "1 colher de sopa de fermento em pó",
            "Doce de leite a gosto"
        ],

        preparo: [
            "Preaqueça o forno a 180 °C.",
            "Misture os ovos, o açúcar e o óleo.",
            "Acrescente o leite e a canela.",
            "Adicione a farinha aos poucos.",
            "Coloque o fermento e mexa delicadamente.",
            "Despeje em uma forma untada e enfarinhada.",
            "Asse por aproximadamente 35 a 40 minutos.",
            "Depois de esfriar, cubra com doce de leite e finalize com canela."
        ]
    },

    fuba: {
        titulo: "Bolo de fubá",

        ingredientes: [
            "2 xícaras de fubá",
            "1 xícara de farinha de trigo",
            "1 e 1/2 xícara de açúcar",
            "3 ovos",
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "1 colher de sopa de fermento em pó",
            "1 pitada de sal"
        ],

        preparo: [
            "Preaqueça o forno a 180 °C.",
            "Misture os ovos, o açúcar e o óleo.",
            "Acrescente o leite.",
            "Adicione o fubá, a farinha e o sal.",
            "Misture até formar uma massa homogênea.",
            "Acrescente o fermento delicadamente.",
            "Despeje em uma forma untada.",
            "Asse por aproximadamente 35 a 45 minutos."
        ]
    },

    milho: {
        titulo: "Bolo de milho",

        ingredientes: [
            "1 lata de milho-verde escorrido",
            "3 ovos",
            "1 xícara de açúcar",
            "1 xícara de leite",
            "1/2 xícara de óleo",
            "1 xícara de fubá",
            "1/2 xícara de farinha de trigo",
            "1 colher de sopa de fermento em pó"
        ],

        preparo: [
            "Preaqueça o forno a 180 °C.",
            "No liquidificador, bata o milho, os ovos, o açúcar, o leite e o óleo.",
            "Acrescente o fubá e a farinha de trigo.",
            "Bata até formar uma mistura homogênea.",
            "Adicione o fermento e misture delicadamente.",
            "Despeje em uma forma untada e enfarinhada.",
            "Asse por aproximadamente 35 a 45 minutos.",
            "Espere esfriar um pouco antes de desenformar."
        ]
    }

};


// ELEMENTOS DA PÁGINA

const botoesBolos = document.querySelectorAll(".cake-card");

const areaReceita = document.getElementById("recipe-area");

const tituloReceita = document.getElementById("recipe-title");

const ingredientesReceita = document.getElementById("recipe-ingredients");

const preparoReceita = document.getElementById("recipe-preparation");

const botaoFechar = document.getElementById("close-recipe");


// ABRIR RECEITA

botoesBolos.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const nomeReceita = botao.dataset.recipe;

        const receita = receitas[nomeReceita];

        if (!receita) {
            return;
        }

        tituloReceita.textContent = receita.titulo;

        ingredientesReceita.innerHTML = "";
        preparoReceita.innerHTML = "";

        receita.ingredientes.forEach(function(ingrediente) {

            const item = document.createElement("li");

            item.textContent = ingrediente;

            ingredientesReceita.appendChild(item);

        });

        receita.preparo.forEach(function(etapa) {

            const item = document.createElement("li");

            item.textContent = etapa;

            preparoReceita.appendChild(item);

        });

        areaReceita.hidden = false;

        areaReceita.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// FECHAR RECEITA

botaoFechar.addEventListener("click", function() {

    areaReceita.hidden = true;

});
