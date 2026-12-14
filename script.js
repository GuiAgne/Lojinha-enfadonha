let Cart_Items = {};

function Add_Items() {
    fetch("itens.json")
        .then(resposta => resposta.json())
        .then(dados => {
            for (const item_info in dados) {
                console.log("new item: " + item_info + "!!")
                
                const item = document.createElement("div");
                item.className = "slide_item";
                item.id = item_info.Id_Item;
                item.textContent = item_info;
                document.body.appendChild(item);
                
                const img_bruh = document.createElement("img");
                img_bruh.src = `Items_Image/${ dados[item_info].Image_ID }.png`;
                img_bruh.alt = "imagem item";
                img_bruh.width = 170;
                img_bruh.style.borderRadius = "10px";
                item.appendChild(img_bruh);
                
                const buttons_part = document.createElement("div");
                buttons_part.className = "buttons_part";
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
    console.log(name_item + ": " + Cart_Items[name_item]);
}