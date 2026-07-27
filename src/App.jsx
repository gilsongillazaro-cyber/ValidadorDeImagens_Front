import { toast } from "react-toastify";
import "./App.css";
import Header from "./components/header.jsx";
import { useRef, useState } from "react";
import api from "./services/api.js";

function App() {
  const texto = useRef();
  const load = useRef();
  const sele = useRef();
  const [foto, setFoto] = useState();

  async function Verificar(e) {
    e.preventDefault();
    texto.current.style.display = "none";
    load.current.style.display = "block";
    try {
      const formData = new FormData();
      formData.append("foto", foto);
      const response = await api.post(
        `${import.meta.env.VITE_UrlBack}/validar/img`,
        formData,
      );
      console.log(response.data);
      toast.success(response.data.mensagem, {
        position: "top-center",
      });
      sele.current.value = "";
      sele.current.innerHTML = "selecione uma imagem";
      setFoto("");
      texto.current.style.display = "block";
      load.current.style.display = "none";
    } catch (erro) {
      texto.current.style.display = "block";
      load.current.style.display = "none";
      sele.current.value = "";
      sele.current.innerHTML = "selecione uma imagem";
      setFoto("");
      console.log(erro);
      toast.error(erro.response.data.mensagem, {
        position: "top-center",
      });
    }
  }

  return (
    <div className="App">
      <Header />
      <div className="container">
        <h2>
          proteção através da visão <span>artificial</span>
        </h2>

        <div className="cont">
          <img src="" alt="" />
          <div>
            <p>
              conteudo adulto: <strong>talvez</strong>
            </p>
            <p>
              violencia: <strong></strong>
            </p>
            <p>
              conteudo medico: <strong></strong>
            </p>
            <p>
              conteudo sugestivo: <strong></strong>
            </p>

            <form onSubmit={Verificar}>
              <label htmlFor="foto">
                <h3 ref={sele}>selecione uma imagem</h3>
                <input
                  type="file"
                  accept="image/*"
                  id="foto"
                  onChange={(e) => {
                    setFoto(e.target.files[0]);
                    sele.current.innerHTML = "imagem seleciona";
                  }}
                />
              </label>
              <button>
                <p ref={texto}>verificar</p>
                <h3 className="load" ref={load}>
                  t
                </h3>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
