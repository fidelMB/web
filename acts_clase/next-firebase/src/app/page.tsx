import Image from "next/image";
import { useState } from "react";
import { db } from "../../firebase/firebase.config";
import { getDocs, collection } from "firebase/firestore";
import { Item } from "./types/page";

export default function Home() {

  const [inputText, setInputText] = useState<string>("");
  const [items, setItems] = useState<Item[]>([]);

  const consulta = async () => {
    const snapshot = await getDocs(collection(db, 'items'));
    setItems(snapshot.docs.map((doc) => ({id: doc.id, inputText: doc.data().inputText})));
  };

  const handleAdd = async () => {

  }
  

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>CRUD NEXT FIREBASE</h1>
      <h2>Formulario</h2>
      <input type="text" placeholder="Nombre Completo" className="border-2" value={inputText}/>
      <button className="border-2 p-2">Agregar</button>
      <h6>Heroes:</h6>
      <div>
        <ul>
          {items.map((item) => 
            <li>
              {item.id}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
