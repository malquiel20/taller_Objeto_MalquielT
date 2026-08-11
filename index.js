let valor;
const select = document.querySelector("#seleccionar")
const div = document.querySelector("#contador")
const p = document.querySelector("#resultados")
const hT1 = document.createElement("h6")
const hT2 = document.createElement("h6")
const hT3 = document.createElement("h6")
const hT4 = document.createElement("h6")
const hH1 = document.createElement("h6")
const hH2 = document.createElement("h6")
const hH3 = document.createElement("h6")
const hH4 = document.createElement("h6")
const hR1 = document.createElement("h6")
const hR2 = document.createElement("h6")
const hR3 = document.createElement("h6")
const hR4 = document.createElement("h6")
const mesaje = document.createElement("h1")
mesaje.textContent="no se encuentra el producto"
hT1.textContent="Telefono______________________________Tecnologia"
hT2.textContent="Televizor_____________________________Tecnologia"
hT3.textContent="Audifono______________________________Tecnologia"
hT4.textContent="Mouse_________________________________Tecnologiar"

hH1.textContent="Baño__________________________________Hogar"
hH2.textContent="Valdoza_______________________________Hogar"
hH3.textContent="Meza__________________________________Hogar"
hH4.textContent="Cosina________________________________Hogar"

hR1.textContent="Pantalon______________________________Ropa"
hR2.textContent="Blusa_________________________________Ropa"
hR3.textContent="zaparo________________________________Ropa"
hR4.textContent="Short_________________________________Ropa"

select.addEventListener("click", () =>{
    valor=select.value;
    console.log(valor);
    if (valor === "todas"){
        p.append("se encuenttran 8 productos")
        div.append(hT1,hT2,hT3,hT4,hH1,hH2,hH3,hH4,hR1,hR2,hR3,hR4)
    }
    if (valor === "tecnologia"){
        p.replaceChildren("se encuenttran 4 productos")
        div.replaceChildren(hT1,hT2,hT3,hT4)
        
    }
    if (valor === "hogar"){
        p.replaceChildren("se encuenttran 4 productos")
        div.replaceChildren(hH1,hH2,hH3,hH4)
        
    }
    if (valor === "ropa"){
        p.replaceChildren("se encuenttran 4 productos")
        div.replaceChildren(hR1,hR2,hR3,hR4)
    }
})