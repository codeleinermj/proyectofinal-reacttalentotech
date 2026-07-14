import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const content = readFileSync(join(__dirname, "..", ".env"), "utf-8");
  const env = {};
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    env[key] = rest.join("=").trim();
  }
  return env;
}

const env = loadEnv();

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

const [ADMIN_EMAIL, ADMIN_PASSWORD] = process.argv.slice(2);

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Uso: node scripts/seed-products.mjs <email> <password>");
  process.exit(1);
}

const products = [
  {
    name: "Zapatilla Urbana Slip-On",
    price: 97000,
    category: "Otras",
    description: "Zapatilla urbana liviana de mesh transpirable, ideal para uso diario.",
    image: "/img/f1.jpg",
  },
  {
    name: "New Balance 9060 Beige",
    price: 150000,
    category: "New Balance",
    description: "New Balance 9060 en colorway beige/crema, diseño retro-futurista con suela XRACER.",
    image: "/img/f2.jpg",
  },
  {
    name: "Puma CA Pro Blancas",
    price: 112000,
    category: "Puma",
    description: "Puma CA Pro blancas, estilo clásico de cancha con detalles en negro.",
    image: "/img/f3.jpg",
  },
  {
    name: "KE Sports Chunky Blancas",
    price: 98000,
    category: "Otras",
    description: "Zapatillas chunky KE Sports, suela alta y diseño deportivo en blanco y tostado.",
    image: "/img/f4.jpg",
  },
  {
    name: "MNG Chunky Blancas",
    price: 105000,
    category: "MNG",
    description: "Zapatillas chunky de Mango (MNG), 100% blancas, estilo minimalista.",
    image: "/img/f5.jpg",
  },
  {
    name: "Nike Air Force 1 Low Roja",
    price: 145000,
    category: "Nike",
    description: "Nike Air Force 1 Low en rojo/blanco/negro, el clásico atemporal.",
    image: "/img/f6.jpg",
  },
  {
    name: "Adidas Yeezy Boost 350 V2",
    price: 160000,
    category: "Adidas",
    description: "Adidas Yeezy Boost 350 V2, tejido Primeknit y suela Boost, colorway claro.",
    image: "/img/f7.jpg",
  },
  {
    name: "Chunky Blancas Deportivas",
    price: 95000,
    category: "Otras",
    description: "Zapatillas deportivas chunky, blancas con detalles grises, suela alta.",
    image: "/img/f8.jpg",
  },
];

async function main() {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);

  await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
  console.log("Autenticado como", ADMIN_EMAIL);

  const productsRef = collection(db, "products");
  for (const product of products) {
    const docRef = await addDoc(productsRef, product);
    console.log(`Creado: ${product.name} -> ${docRef.id}`);
  }

  console.log(`Listo. ${products.length} productos cargados.`);
  process.exit(0);
}

main().catch((err) => {
  console.error("Error al cargar productos:", err);
  process.exit(1);
});
