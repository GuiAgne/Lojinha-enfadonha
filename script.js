let valor_soma_items_carrinho = 0
let Cart_Items = new Proxy({}, {
    set(target, property, value) {
        const quantidade_prev = target[property] || 0;
        
        target[property] = value;

        const area_cart = document.getElementById("items_cart_area");
        if (document.getElementById(property + "_icon")) {
            const get_icon = document.getElementById(property + "_icon");
            get_icon.querySelector('h6').textContent = "x" + value;
        }
        else {
            const new_icon = document.createElement("div");
            new_icon.style.backgroundColor = "#91b9c9";
            new_icon.classList = "cart_item_icon";
            new_icon.id = property + "_icon";

            area_cart.appendChild(new_icon);

            const img_icon = document.createElement("img");
            fetch("itens.json")
                .then(resposta => resposta.json())
                .then(dados => {
                    img_icon.src = `Items_Image/${dados[property].Image_ID }.png`;
            });
            img_icon.style.width = "80px";
            img_icon.style.height = "80px";
            img_icon.style.marginLeft = "10px";
            img_icon.style.border = "3px solid black";
            img_icon.style.borderRadius = "20%";
            new_icon.appendChild(img_icon);

            const name_item = document.createElement("h2");
            name_item.textContent = property;
            name_item.style.textAlign = "left";
            name_item.style.marginTop = "10px";
            name_item.style.marginLeft = "10px";
            new_icon.appendChild(name_item);

            const quantidade = document.createElement("h6");
            quantidade.textContent = "x1";
            quantidade.style.width = "60px";
            quantidade.style.textAlign = "left";
            new_icon.appendChild(quantidade);

            const delete_button = document.createElement("img");
            delete_button.className = "buttons_styleCart";
            delete_button.src = "Icons/TrashCan_Icon.png";
            delete_button.style.width = "70px";
            delete_button.style.height = "70px";
            delete_button.style.backgroundColor = '#ba2626';
            delete_button.style.border = "3px solid #000000";
            delete_button.style.marginRight = "20px";
            delete_button.onclick = () => Cart_buttons('delete', property);
            new_icon.appendChild(delete_button);
        }

        const diferença = value - quantidade_prev;

        if (diferença !== 0) {
            fetch("itens.json")
                .then(resposta => resposta.json())
                .then(dados => {
                    const valor = dados[property].Preço;
                    valor_soma_items_carrinho += valor * diferença;
                    document.getElementById("total_carrinho_valor").textContent = "Total: R$" + valor_soma_items_carrinho;
                });
        }

        return true;
    },

    deleteProperty(target, property) {
        if (document.getElementById(property + "_icon")) {
            document.getElementById(property + "_icon").remove()
        }

        delete target[property];
        
        return true;
    }
});

// Animations:
function loop(thing) {
    let initialWidth = thing.getBoundingClientRect().width;
    let width = initialWidth;
    let growing = true;

    function animate() {
        if (width >= initialWidth * 1.2) growing = false;
        if (width <= initialWidth) growing = true;

        width += growing ? 0.5 : -0.5;
        thing.style.width = width + "px";

        requestAnimationFrame(animate);
    }

    animate();
}


// Add the items to screen:
function Add_Items() {
    fetch("itens.json")
        .then(resposta => resposta.json())
        .then(dados => {
            for (const item_info in dados) {
                console.log("new item: " + item_info + "!!")
                
                const item = document.createElement("div");
                item.className = "slide_item";
                item.id = dados[item_info].Id_Item;
                item.textContent = item_info;
                document.getElementById(dados[item_info].Category).appendChild(item);
                
                const img_bruh = document.createElement("img");
                img_bruh.src = `Items_Image/${ dados[item_info].Image_ID }.png`;
                img_bruh.alt = "imagem", item_info;
                img_bruh.width = "160";
                img_bruh.style.borderRadius = "10px";
                img_bruh.style.border = "3px solid #000000";
                img_bruh.style.backgroundColor = "white";

                // Effect Hover Image Item:
                if (dados[item_info].Image_ID_Side) {
                    img_bruh.addEventListener("mouseenter", () => {
                        img_bruh.src = `Items_Image/${ dados[item_info].Image_ID_Side }.png`;
                    });

                    img_bruh.addEventListener("mouseleave", () => {
                        img_bruh.src = `Items_Image/${ dados[item_info].Image_ID }.png`;
                    });
                }
                
                item.appendChild(img_bruh);
                
                // New Item Icon:
                if (dados[item_info].Is_New) {
                    const new_icon = document.createElement("img");
                    new_icon.src = "Icons/New_Icon.png";
                    new_icon.alt = "item-novo";

                    new_icon.style.width = "70px";
                    new_icon.style.position = "absolute";
                    new_icon.style.top = "40px";
                    new_icon.style.right = "-10px";
                    new_icon.style.transform = "rotate(20deg)";
                    new_icon.style.zIndex = "10";
                    new_icon.style.pointerEvents = "none";

                    item.style.position = "relative";
                    item.appendChild(new_icon);
                    loop(new_icon);
                }

                const valor_text = document.createElement("h3");
                valor_text.textContent = `Valor: R$${ dados[item_info].Preço }`;
                valor_text.style.margin = "auto";
                item.appendChild(valor_text);

                const buttons_part = document.createElement("div");
                buttons_part.className = "buttons_part";
                buttons_part.style.marginBottom = "auto";
                buttons_part.style.height = "80px";
                item.appendChild(buttons_part);

                const remove_button = document.createElement("div");
                remove_button.className = "buttons_styleCart";
                remove_button.textContent = "─";
                remove_button.style.textAlign = "center";
                remove_button.style.backgroundColor = '#ba2626';
                remove_button.style.border = "3px solid #000000";
                remove_button.onclick = () => Cart_buttons('remove', item_info);
                buttons_part.appendChild(remove_button);

                const num_quantidade = document.createElement("h2");
                num_quantidade.textContent = "0";
                num_quantidade.id = "num_quant_" + item_info;
                num_quantidade.style.fontSize = "45px";
                num_quantidade.style.textAlign = "center";
                buttons_part.appendChild(num_quantidade);
                
                const add_button = document.createElement("div");
                add_button.className = "buttons_styleCart";
                add_button.textContent = "+";
                add_button.style.textAlign = "center";
                add_button.style.backgroundColor = '#4cc736';
                add_button.style.border = "3px solid #000000";
                add_button.onclick = () => Cart_buttons('add', item_info);
                buttons_part.appendChild(add_button);
            };
    });
}

// Cart System:
function Cart_buttons(action, name_item) {
    if (action == "add") {
        if (Cart_Items[name_item]) {
            Cart_Items[name_item] = Cart_Items[name_item] + 1;
        }
        else {
            Cart_Items[name_item] = 1;
        }
    }
    if (action == "remove") {
        if (Cart_Items[name_item]) {
            Cart_Items[name_item] = Cart_Items[name_item] - 1;
            if (Cart_Items[name_item] == 0) {
                delete Cart_Items[name_item];
            }
        }
    }
    if (action == "delete") {
        if (Cart_Items[name_item]) {
            document.getElementById("num_quant_" + name_item).textContent = "0"
            delete Cart_Items[name_item];
        }
    }

    const notification_icon = document.getElementById("n_icon");
    if (Object.keys(Cart_Items).length > 0) {
        notification_icon.style.opacity = "1";
    }
    else {
        notification_icon.style.opacity = "0";
    }

    document.getElementById("num_quant_" + name_item).textContent = Cart_Items[name_item] || "0";
}

// Blur Screen:
function active_blur(active, screen_name) {
    if (screen_name == "Pagamento_Screen" && Object.keys(Cart_Items).length == 0) {
        console.log("Carrinho está vazio.... :(");
        return;
    }
    if (screen_name == "Pagamento_Screen" && Object.keys(Cart_Items).length > 0) {
        Load_InfoCliente();
    }

    const blur_screen = document.getElementById("blur_screen");
    blur_screen.style.opacity = active ? "1" : "0";
    blur_screen.style.pointerEvents = active ? "auto" : "none";
    document.body.style.overflow = active ? "hidden" : "";

    document.querySelectorAll(".Screen_Style").forEach(screen => {
        screen.classList.remove('active');
    });

    if (active) {
        document.getElementById(screen_name).classList.add('active');
    }
}

// Buy System:
const informações_bagulhadas = {
    nome_completo: false,
    email: false,
    cep: false,
    numero_casa: false
}

function Buy_System(valor_pagamento) {
    if (informações_bagulhadas.nome_completo == true
        && informações_bagulhadas.email == true
        && informações_bagulhadas.cep == true
        && informações_bagulhadas.numero_casa == true
    ) {
            for (const item_name in Cart_Items) {
                console.log("Comprando:", item_name, "- quantidade:", Cart_Items[item_name]);
            }
            const apenas_valor = valor_pagamento.replace("Total: R$", "").trim();
            const valor_pagamento_Number = Number(apenas_valor);
            console.log("Valor do pagamento:", valor_pagamento_Number);

            console.log(">> COMPRA REALIZADA!!! <<");

            Save_InfoCliente();
    }
    else {
        console.log("Algo está incorreto ou faltando...");
    }
}


// ---------------------- Outros ---------------------- \\
function Back_to_TopSite() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Melhor movimentação pelos inputs:
const inputs = document.querySelectorAll(".Informações_cliente input");

async function add_change_input(input) {
    // Confirmação input NOME COMPLETO:
    if (input.id == "nome") {
        if (input.value.trim() !== "" && input.value.length > 0) {
            informações_bagulhadas.nome_completo = true;
        }
        else {
            informações_bagulhadas.nome_completo = false;
        }
    }

    // Confirmação input CEP:
    if (input.id == "cep") {
        if (input.value.length !== 9) {
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").style.color = "red";
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").textContent = "Digite um CEP válido!";
            informações_bagulhadas.cep = false;
            return;
        }
        
        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${input.value}/json/`);
            const dados = await resposta.json();

            if (dados.erro) {
                document.getElementById("Bairro_Rua_Cidade_cepTEXT").style.color = "red";
                document.getElementById("Bairro_Rua_Cidade_cepTEXT").textContent = "Cep não encontrado!!";
                informações_bagulhadas.cep = false;
                return;
            }

            document.getElementById("Bairro_Rua_Cidade_cepTEXT").style.color = "black";
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").textContent = 
            `Bairro: ${dados.bairro} | Rua: ${dados.logradouro} | Cidade: ${dados.localidade}`;
            informações_bagulhadas.cep = true;
        }
        catch (erro) {
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").style.color = "red";
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").textContent = "Erro ao consultar o Cep!";
            informações_bagulhadas.cep = false;
        }
    }

    // Confirmação input EMAIL:
    if (input.id == "email") {
        if (input.checkValidity()) {
            document.getElementById("email_Text").style.color = "black";
            document.getElementById("email_Text").textContent = "Email Válido!";
            informações_bagulhadas.email = true;
        }
        else {
            document.getElementById("email_Text").style.color = "red";
            document.getElementById("email_Text").textContent = "Email inválido!";
            informações_bagulhadas.email = false;
        }
    }

    // Confirmação input NUMERO:
    if (input.id == "numero_casa") {
        input.value = input.value.replace(/[^0-9]/g, "");
        if (input.value.trim() !== "" && input.value.length > 0) {
            informações_bagulhadas.numero_casa = true;
        }
        else {
            informações_bagulhadas.numero_casa = false;
        }
    }
}

inputs.forEach((input, index) => {
    // ADICIONAR ALTERAÇÕES POR "ENTER":
    input.addEventListener("keydown", async (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            inputs[index + 1]?.focus();

            add_change_input(input)
        }
    })

    // ADICIONAR ALTERAÇÕES POR "PERDER O FOCO":
    input.addEventListener("blur", function() {
        add_change_input(input)
    })
});


// Informações cliente - Salvar/Carregar:
function Save_InfoCliente() {
    const Info = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        cep: document.getElementById("cep").value,
        numero_casa: document.getElementById("numero_casa").value
    };

    localStorage.setItem("Client_Info", JSON.stringify(Info));
    console.log("Dados salvos com sucesso!");
}

async function Load_InfoCliente() {
    const Saved_Info = localStorage.getItem("Client_Info");

    if (Saved_Info) {
        const Info = JSON.parse(Saved_Info);

        document.getElementById("nome").value = Info.nome || "";
        document.getElementById("email").value = Info.email || "";
        document.getElementById("cep").value = Info.cep || "";
        document.getElementById("numero_casa").value = Info.numero_casa || "";
        
        for (const info in informações_bagulhadas) {
            informações_bagulhadas[info] = true;
        }

        informações_bagulhadas.nome_completo = true;
        informações_bagulhadas.email = true;
        informações_bagulhadas

        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${Info.cep}/json/`);
            const dados = await resposta.json();

            if (dados.erro) {
                document.getElementById("Bairro_Rua_Cidade_cepTEXT").style.color = "red";
                document.getElementById("Bairro_Rua_Cidade_cepTEXT").textContent = "Cep não encontrado!!";
                informações_bagulhadas.cep = false;
                return;
            }

            document.getElementById("Bairro_Rua_Cidade_cepTEXT").style.color = "black";
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").textContent = 
            `Bairro: ${dados.bairro} | Rua: ${dados.logradouro} | Cidade: ${dados.localidade}`;
            informações_bagulhadas.cep = true;
        }
        catch (erro) {
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").style.color = "red";
            document.getElementById("Bairro_Rua_Cidade_cepTEXT").textContent = "Erro ao consultar o Cep!";
            informações_bagulhadas.cep = false;
        }
    }
}

// Estrutura Cep input:
const cep_Input = document.getElementById("cep");

cep_Input.addEventListener("input", function () {
    let value_cep = this.value.replace(/\D/g, "");
    value_cep = value_cep.substring(0, 8);

    if (value_cep.length > 5) {
        value_cep = value_cep.replace(/^(\d{5})(\d)/, "$1-$2");
    }
    this.value = value_cep;
});