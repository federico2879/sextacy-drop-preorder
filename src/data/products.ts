// Drop // 02: explicit product manifest for the original ImageKit photographs and mockups.
const MERCH_IMAGEKIT_BASE = "https://ik.imagekit.io/sextacy/merch_2/";

export const getMerchImage = (
  filename: string,
  transform = "w-1200,q-70,f-auto"
) => `${MERCH_IMAGEKIT_BASE}${encodeURIComponent(filename)}?tr=${transform}`;

export const reMerchTransform = (url: string, transform: string): string => {
  if (!url.startsWith(MERCH_IMAGEKIT_BASE)) return url;
  return `${url.split("?")[0]}?tr=${transform}`;
};

export interface Product {
  id: number;
  name: string;
  price: number;
  sizes: readonly string[];
  graphicCover: string;
  graphicImages: string[];
  lifestyleImages: string[];
  productPageImages: string[];
}

export const PREORDER_SIZES = ["XS", "S", "M", "L", "XL"] as const;
export const formatPrice = (price: number) => new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);

const dropProducts = [
  {
    id: 3,
    price: 50,
    name: "SEXTACY RECORDS hoodie",
    cover: "FELPA_RECORDS.jpeg",
    photos: ["BOCCIOFILA_1.jpg","BOCCIOFILA_2.jpg"],
  },
  {
    id: 1,
    price: 30,
    name: "RECORDS 2024 longsleeve",
    cover: "RecordsTurin_Mockup.jpg",
    photos: ["LAUREA.jpg","MATRIMONIO.jpg"],
  },
  {
    id: 4,
    price: 25,
    name: "SXTRTM tee",
    cover: "SXTRTM_Mockup.jpg",
    photos: ["MATRIMONIO.jpg"],
  },
  {
    id: 2,
    price: 20,
    name: "I LOVE SEXTACY tee",
    cover: "LoveTee_Mockup.jpg",
    photos: ["VIRGI_1.jpg","VIRGI_2.jpg","PSICOLOGA.jpg","MATRIMONIO.jpg"],
  },
  {
    id: 5,
    price: 25,
    name: "TESCHIO tee",
    cover: "EditorialeTeschio_Mockup.jpg",
    photos: ["MAROCCO_1.jpg","MAROCCO_2.jpg"],
  },
];

export const products: Product[] = dropProducts.map(({ id, name, price, cover, photos }) => {
  const mockup = getMerchImage(cover);
  const lifestyleImages = photos.map((file) => getMerchImage(file));
  return {
    id,
    name,
    price,
    sizes: PREORDER_SIZES,
    graphicCover: mockup,
    graphicImages: [mockup],
    lifestyleImages,
    productPageImages: [mockup, ...lifestyleImages],
  };
});

// Each editorial photo appears only once per loop, even if it belongs to multiple products.
export const editorialImages = [
  "MATRIMONIO.jpg",
  "VIRGI_1.jpg",
  "BOCCIOFILA_1.jpg",
  "LAUREA.jpg",
  "MAROCCO_1.jpg",
  "PSICOLOGA.jpg",
  "VIRGI_2.jpg",
  "BOCCIOFILA_2.jpg",
  "MAROCCO_2.jpg",
].map((file) => getMerchImage(file, "w-1000,q-70,f-auto"));

export const getProduct = (id: string) =>
  products.find((p) => String(p.id) === id);
