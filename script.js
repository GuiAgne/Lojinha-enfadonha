let valor_soma_items_carrinho = 0
let Cart_Items = new Proxy({}, {
    set(target, property, value) {
        const quantidade_prev = target[property] || 0;
        const new_quantidade = value;

        target[property] = new_quantidade;

        const area_cart = document.getElementById("items_cart_area");
        if (document.getElementById(property + "_icon")) {
            const get_icon = document.getElementById(property + "_icon");
            get_icon.querySelector("h2").textContent = "x" + value;
        }
        else {
            const new_icon = document.createElement("div");
            fetch("itens.json")
                .then(resposta => resposta.json())
                .then(dados => {
                    new_icon.style.backgroundImage = "url(Items_Image/" + dados[property].Image_ID + ".png)";
            });
            new_icon.style.backgroundSize = "cover";
            new_icon.style.backgroundColor = "white";
            new_icon.style.backgroundPosition = "center";
            new_icon.classList = "small_item_icon";
            new_icon.textContent = property;
            new_icon.style.textAlign = "left";
            new_icon.style.fontSize = "20px";
            new_icon.id = property + "_icon";

            area_cart.appendChild(new_icon);

            const num_quantidade = document.createElement("h2");
            num_quantidade.textContent = "x" + value;
            num_quantidade.style.fontSize = "50px";
            num_quantidade.style.marginTop = "27px";
            new_icon.appendChild(num_quantidade);
        }

        const diferença = new_quantidade - quantidade_prev;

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
                    new_icon.src = "Icons/New_Item_Icon.png";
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
                remove_button.className = "button";
                remove_button.textContent = "─";
                remove_button.style.textAlign = "center";
                remove_button.style.backgroundColor = '#ba2626';
                remove_button.style.border = "3px solid #000000";
                remove_button.onclick = () => Cart_buttons('remove', item_info, num_quantidade);
                buttons_part.appendChild(remove_button);

                const num_quantidade = document.createElement("h2");
                num_quantidade.textContent = "0";
                num_quantidade.id = "";
                num_quantidade.style.fontSize = "45px";
                num_quantidade.style.textAlign = "center";
                buttons_part.appendChild(num_quantidade);

                const add_button = document.createElement("div");
                add_button.className = "button";
                add_button.textContent = "+";
                add_button.style.textAlign = "center";
                add_button.style.backgroundColor = '#4cc736';
                add_button.style.border = "3px solid #000000";
                add_button.onclick = () => Cart_buttons('add', item_info, num_quantidade);
                buttons_part.appendChild(add_button);
            };
    });
}

// Cart System:
function Cart_buttons(action, name_item, num_quantidade_item) {
    if (action == "add") {
        if (Cart_Items[name_item]) {
            Cart_Items[name_item] = Cart_Items[name_item] + 1;
        }
        else {
            Cart_Items[name_item] = 1;
        }
    }
    else {
        if (Cart_Items[name_item]) {
            Cart_Items[name_item] = Cart_Items[name_item] - 1;
            if (Cart_Items[name_item] == 0) {
                delete Cart_Items[name_item];
            }
        }
    }

    const notification_icon = document.getElementById("n_icon");
    if (Object.keys(Cart_Items).length > 0) {
        notification_icon.style.opacity = "1";
    }
    else {
        notification_icon.style.opacity = "0";
    }

    num_quantidade_item.textContent = Cart_Items[name_item] || "0";
}

// Blur Screen:
function active_blur(active, screen_name) {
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
function Buy_System(valor_pagamento) {
    if (Object.keys(Cart_Items).length > 0) {
        for (const item_name in Cart_Items) {
            console.log("Comprando:", item_name, "- quantidade:", Cart_Items[item_name]);
        }
        const apenas_valor = valor_pagamento.replace("Total: R$", "").trim();
        console.log("Valor do pagamento:", Number(apenas_valor));
    }
    else {
        console.log("Carrinho está vazio.... :(")
    }
}

function Back_to_TopSite() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}