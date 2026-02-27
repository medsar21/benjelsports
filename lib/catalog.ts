import { readdir } from "fs/promises";
import path from "path";

export type CategoryId =
  | "maillots"
  | "entrainement"
  | "basketball"
  | "sport-militaire"
  | "arbitre"
  | "accessoires"
  | "clubs"
  | "autres";

export type ProductItem = {
  id: string;
  name: string;
  images: string[];
  categoryId: CategoryId;
};

export type CategorySection = {
  id: CategoryId;
  label: string;
  description: string;
  products: ProductItem[];
};

export type ProductCardItem = {
  cardId: string;
  productId: string;
  name: string;
  image: string;
  imageIndex: number;
  imageCount: number;
  categoryId: CategoryId;
};

type CatalogFolder = {
  relativeDir: string;
  files: string[];
};

export const CATEGORY_META: Record<CategoryId, { label: string; description: string }> = {
  maillots: {
    label: "Maillots",
    description: "Tenues officielles et variantes de couleurs",
  },
  entrainement: {
    label: "Entraînement",
    description: "Ensembles d'entraînement et tenues de pratique",
  },
  basketball: {
    label: "Basket-ball",
    description: "Collection basket-ball",
  },
  "sport-militaire": {
    label: "Sport Militaire",
    description: "Gamme sport militaire",
  },
  arbitre: {
    label: "Arbitre",
    description: "Maillots d'arbitre",
  },
  accessoires: {
    label: "Accessoires",
    description: "Sacs, cartables et accessoires",
  },
  clubs: {
    label: "Club partenaire",
    description: "Articles du club partenaire",
  },
  autres: {
    label: "Autres",
    description: "Produits additionnels",
  },
};

export const CATEGORY_ORDER: CategoryId[] = [
  "maillots",
  "entrainement",
  "basketball",
  "sport-militaire",
  "arbitre",
  "accessoires",
  "clubs",
  "autres",
];

const SPLIT_BY_IMAGE = new Set(["accessoir", "arbites maillot", "club partenaire"]);

const ROOT_NAME_OVERRIDES: Record<string, string> = {
  "sac air.png": "Sac Air",
  "sac airbenjel.png": "Sac Airbenjel",
  "cartablle air.png": "Cartable Air",
  "cartable airbenjel.png": "Cartable Airbenjel",
  "maillot pro 3.jpeg": "Maillot Pro 3",
  "maillot noir.png": "Maillot Noir",
  "tenu noir .jpeg": "Tenu Noir",
};

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

function isImageFile(fileName: string) {
  return IMAGE_EXTENSIONS.has(path.extname(fileName).toLowerCase());
}

function encodeAssetPath(assetPath: string) {
  return assetPath
    .split("/")
    .map((segment, index) => (index === 0 ? segment : encodeURIComponent(segment)))
    .join("/");
}

function formatDisplayName(raw: string) {
  const value = raw
    .replace(/\.[^/.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!value) {
    return "Produit";
  }

  return value
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function toId(seed: string) {
  return seed
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function categoryFromRelativeDir(relativeDir: string): CategoryId {
  const firstSegment = relativeDir.split("/")[0]?.toLowerCase() ?? "";

  if (firstSegment === "sport militaire") return "sport-militaire";
  if (firstSegment === "arbites maillot") return "arbitre";
  if (firstSegment === "accessoir") return "accessoires";
  if (firstSegment === "club partenaire") return "clubs";
  if (firstSegment.startsWith("basket")) return "basketball";
  if (
    firstSegment.startsWith("entrain") ||
    firstSegment.startsWith("entren") ||
    firstSegment.startsWith("entre")
  ) {
    return "entrainement";
  }

  return "maillots";
}

function categoryFromRootFile(fileName: string): CategoryId | null {
  const lower = fileName.toLowerCase();

  if (lower.startsWith("hero-") || lower.startsWith("hero ")) {
    return null;
  }
  if (lower.includes("sac") || lower.includes("cartable")) {
    return "accessoires";
  }
  if (lower.includes("maillot") || lower.includes("tenu")) {
    return "maillots";
  }

  return "autres";
}

function sortFiles(files: string[]) {
  return [...files].sort((a, b) => {
    const rank = (value: string) => (value.toLowerCase().startsWith("image") ? 0 : 1);
    const rankDiff = rank(a) - rank(b);
    if (rankDiff !== 0) return rankDiff;
    return a.localeCompare(b, "fr", { sensitivity: "base", numeric: true });
  });
}

function specialName(relativeDir: string, fileName: string, index: number) {
  const folder = relativeDir.toLowerCase();

  if (folder === "accessoir") {
    return `Accessoire ${index + 1}`;
  }

  if (folder === "club partenaire") {
    if (index === 0) return "Airbenjel Polo 1";
    if (index === 1) return "Airbenjel Short 1";
    return `Club Partenaire ${index + 1}`;
  }

  if (folder === "arbites maillot") {
    const lowerFile = fileName.toLowerCase();
    if (lowerFile.includes("jaune")) return "Maillot Arbitre Pro Jaune";
    if (lowerFile.includes("noir")) return "Maillot Arbitre Pro Noir";
    if (lowerFile.includes("orange")) return "Maillot Arbitre Pro Orange";
    if (lowerFile.includes("rose")) return "Maillot Arbitre Pro Rose";
    return `Maillot Arbitre Pro ${index + 1}`;
  }

  return formatDisplayName(fileName);
}

function defaultName(relativeDir: string) {
  const parts = relativeDir.split("/");
  const first = parts[0]?.toLowerCase() ?? "";
  const last = parts.at(-1) ?? relativeDir;

  if (first === "sport militaire" && parts.length > 1) {
    return `Sport Militaire ${formatDisplayName(last)}`;
  }

  return formatDisplayName(last);
}

async function collectCatalogFolders(baseDir: string, relativeDir = ""): Promise<CatalogFolder[]> {
  const entries = await readdir(baseDir, { withFileTypes: true });
  const directories = entries.filter((entry) => entry.isDirectory());
  const files = sortFiles(
    entries.filter((entry) => entry.isFile() && isImageFile(entry.name)).map((entry) => entry.name)
  );

  let collected: CatalogFolder[] = [];
  if (relativeDir && files.length > 0) {
    collected.push({
      relativeDir: relativeDir.replace(/\\/g, "/"),
      files,
    });
  }

  for (const directory of directories) {
    const nextRelative = relativeDir ? `${relativeDir}/${directory.name}` : directory.name;
    const nextDir = path.join(baseDir, directory.name);
    const children = await collectCatalogFolders(nextDir, nextRelative);
    collected = collected.concat(children);
  }

  return collected;
}

export async function loadProducts(): Promise<ProductItem[]> {
  const products: ProductItem[] = [];
  const seenImage = new Set<string>();

  const publicProductDir = path.join(process.cwd(), "public", "product");
  const airbenjDir = path.join(publicProductDir, "airbenjel photo produit");
  const folders = await collectCatalogFolders(airbenjDir);

  for (const folder of folders) {
    const normalizedFolder = folder.relativeDir.toLowerCase();
    const categoryId = categoryFromRelativeDir(folder.relativeDir);

    if (SPLIT_BY_IMAGE.has(normalizedFolder)) {
      folder.files.forEach((fileName, index) => {
        const rawPath = `/product/airbenjel photo produit/${folder.relativeDir}/${fileName}`;
        const imagePath = encodeAssetPath(rawPath);
        if (seenImage.has(imagePath)) return;
        seenImage.add(imagePath);

        const name = specialName(folder.relativeDir, fileName, index);
        products.push({
          id: toId(`${folder.relativeDir}-${fileName}`),
          name,
          images: [imagePath],
          categoryId,
        });
      });
      continue;
    }

    const imagePaths = folder.files.map((fileName) =>
      encodeAssetPath(`/product/airbenjel photo produit/${folder.relativeDir}/${fileName}`)
    );
    imagePaths.forEach((imagePath) => seenImage.add(imagePath));

    products.push({
      id: toId(folder.relativeDir),
      name: defaultName(folder.relativeDir),
      images: imagePaths,
      categoryId,
    });
  }

  const rootEntries = await readdir(publicProductDir, { withFileTypes: true });
  const rootFiles = rootEntries
    .filter((entry) => entry.isFile() && isImageFile(entry.name))
    .map((entry) => entry.name);

  for (const fileName of rootFiles) {
    const categoryId = categoryFromRootFile(fileName);
    if (!categoryId) continue;

    const imagePath = encodeAssetPath(`/product/${fileName}`);
    if (seenImage.has(imagePath)) continue;
    seenImage.add(imagePath);

    const name = ROOT_NAME_OVERRIDES[fileName.toLowerCase()] ?? formatDisplayName(fileName);

    products.push({
      id: toId(fileName),
      name,
      images: [imagePath],
      categoryId,
    });
  }

  return products.sort((a, b) =>
    a.name.localeCompare(b.name, "fr", { sensitivity: "base", numeric: true })
  );
}

export async function getProductById(id: string) {
  const products = await loadProducts();
  return products.find((product) => product.id === id) ?? null;
}

export async function getCategorySections(): Promise<CategorySection[]> {
  const products = await loadProducts();

  return CATEGORY_ORDER.map((categoryId) => {
    const categoryProducts = products.filter((product) => product.categoryId === categoryId);
    return {
      id: categoryId,
      ...CATEGORY_META[categoryId],
      products: categoryProducts,
    };
  }).filter((section) => section.products.length > 0);
}

export function expandProductsToCards(products: ProductItem[]): ProductCardItem[] {
  return products.flatMap((product) => {
    if (product.images.length === 0) {
      return [
        {
          cardId: `${product.id}-image-0`,
          productId: product.id,
          name: product.name,
          image: "/product/hero-5.png",
          imageIndex: 1,
          imageCount: 1,
          categoryId: product.categoryId,
        },
      ];
    }

    return product.images.map((image, index) => ({
      cardId: `${product.id}-image-${index + 1}`,
      productId: product.id,
      name: product.name,
      image,
      imageIndex: index + 1,
      imageCount: product.images.length,
      categoryId: product.categoryId,
    }));
  });
}
