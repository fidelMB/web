import CryptoJS from "crypto-js"

function App() {  
  const message = "Hello world!";

  const cifrado = message + import.meta.env.VITE_APP_SALT + import.meta.env.VITE_APP_PEPPER

  const hashing = CryptoJS.AES.encrypt(message, '123456789').toString();

  return (
    <div>
      <p>Mensaje: {message}</p>
      <p>Cifrado: {cifrado}</p>
      <p>Hash: {hashing}</p>
    </div>
  )
}

export default App
