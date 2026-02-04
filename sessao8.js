const inventario = [
{ id: 1, nome: "Teclado Mecânico RGB", preco: 85, categoria: ["Informática", "Periféricos"],
emStock: true },
{ id: 2, nome: "Frigideira a Ar (Air Fryer)", preco: 110, categoria: ["Eletrodomésticos", "Cozinha"],
emStock: true },
{ id: 3, nome: "Cadeira de Escritório Ergonómica", preco: 180, categoria: ["Escritório",
"Mobiliário"], emStock: false },
{ id: 4, nome: "Ecrã Curvo 27' 144Hz", preco: 250, categoria: ["Informática", "Ecrãs"], emStock:
true },
{ id: 5, nome: "Máquina de Café de Cápsulas", preco: 75, categoria: ["Eletrodomésticos",
"Cozinha"], emStock: true },
{ id: 6, nome: "Caderno Inteligente A5", preco: 30, categoria: ["Escritório", "Papelaria"], emStock:
true },
{ id: 7, nome: "Trotinete Elétrica", preco: 450, categoria: ["Lazer", "Mobilidade"], emStock: false },
{ id: 8, nome: "Rato Sem Fios Vertical", preco: 55, categoria: ["Informática", "Periféricos"],
emStock: true }
];

//filter para encontrar produtos em stock

function filtrar() {
    encontrar = inventario.filter (stock => stock.emStock)
    return encontrar;
} 
//console.log (filtrar());

//filter para encontrar produtos em stock e com preços abaixo de 100 euros

function filtrarStockPreco () {
    return inventario.filter(stockMenor100 => stockMenor100.emStock && stockMenor100.preco < 100);
};
//console.log (filtrarStockPreco());

//Utilize o some para identificar se possui algum elemento sem stock e em seguida liste quais;

function ausenciaStock () {
    const noStock = inventario.some(stock => !stock.emStock);
   
    if (!noStock) {
        return [];
    }
    return inventario.filter(stock => !stock.emStock);
}

//console.log(ausenciaStock())

//map para criar lista de preços com IVA (para facilitar considere que todos os produtos pagam 23% de IVA);

function precoIVA() {
    return inventario.map(precos => {
        return {
            ...precos,
        precoComIVA: + (precos.preco * 0.23).toFixed(2)
        };
    });
}
//console.log (precoIVA());







