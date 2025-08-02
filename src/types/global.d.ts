export {};

declare global {
  interface Product {
    id: string;
    name: string;
    price: number;
    discount:number
    imageSrc: string;
    rating: number;
    catogery?: string;
    isTopPick: boolean;
    isNewArrival: boolean;
  }
}
