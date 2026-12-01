import type {Product} from "@/types";
export const menu:Product[]=[
{id:"x-burguer",name:"X-Burguer",description:"Pão brioche, hambúrguer artesanal, queijo e molho da casa.",price:18,category:"Lanches",emoji:"🍔",available:true,extras:[{name:"Bacon crocante",price:4},{name:"Queijo extra",price:3},{name:"Ovo",price:2}]},
{id:"x-salada",name:"X-Salada",description:"Hambúrguer, queijo derretido, alface, tomate e maionese.",price:21,category:"Lanches",emoji:"🥬",available:true,extras:[{name:"Bacon crocante",price:4},{name:"Queijo extra",price:3}]},
{id:"x-tudo",name:"X-Tudo",description:"O clássico completo: queijo, presunto, ovo e salada.",price:27,category:"Lanches",emoji:"🍔",available:true,extras:[{name:"Bacon crocante",price:4},{name:"Hambúrguer extra",price:7}]},
{id:"batata",name:"Batata crocante",description:"Porção douradinha, perfeita para compartilhar.",price:14,category:"Porções",emoji:"🍟",available:true},
{id:"frango",name:"Iscas de frango",description:"Frango empanado e crocante com molho especial.",price:24,category:"Porções",emoji:"🍗",available:true},
{id:"refri",name:"Refrigerante lata",description:"350 ml • consulte os sabores.",price:6,category:"Bebidas",emoji:"🥤",available:true},
{id:"suco",name:"Suco natural",description:"Geladinho, feito na hora.",price:8,category:"Bebidas",emoji:"🧃",available:true},
{id:"combo",name:"Combo da casa",description:"X-Burguer + batata + refrigerante lata.",price:29,category:"Combos",emoji:"🍔",available:true},
{id:"combo2",name:"Combo família",description:"2 X-Salada + batata grande + 2 refrigerantes.",price:54,category:"Combos",emoji:"🍱",available:false}
];
