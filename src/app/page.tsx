"use client";

import { useState } from "react";
import ContainerBackHome from "./components/ContainerBackHome";

const MainPage = () => {
  
  const [modal,setModal] = useState<boolean>(false);
  //setState para cambiar el valor de un booleano

  return (
    <div>
      <h1>Nuestra paginita</h1>

      <button onClick={()=>{setModal(true)}}>Enseñar modalito</button>
        {modal && <ContainerBackHome setState={setModal}>
            <h1>Esto es un titulo dentro</h1>

            <p>Textacooooooooooooooooooooooooo</p>
        </ContainerBackHome>}
    

    </div>

  )
}

export default MainPage;