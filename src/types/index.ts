export type Category = "Todos" | "Lanches" | "Porções" | "Bebidas" | "Combos";
export type Product = { id:string; name:string; description:string; price:number; category:Exclude<Category,"Todos">; emoji:string; available:boolean; extras?:{name:string;price:number}[] };
export type CartLine = { product:Product; qty:number; extras:string[]; note:string };
