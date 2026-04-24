import Input from '../Input';
import styled from 'styled-components';
import { useState } from 'react';
import { livros } from './dadosPesquisa'; 
// dados precisam das {} para serem importados, porque não é default, tem que ser nomeado.

const PesquisaContainer = styled.section`
    background-image: linear-gradient(90deg, #002f52 35%, #326589 165%); 
    color: #fff;
    text-align: center;
    padding: 85px 0;
    height: 270px;
    width: 100%;
`
const Titulo = styled.h2`
    color: #fff;
    font-size: 36px;
    text-align: center;
    width: 100%;
`
const Subtitulo = styled.h3`
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 40px;
` 
const Resultado = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
    cursor: pointer;
    p{
        width: 200px;
    }
    img{
        width: 100px;
    }
    &:hover{
        border: 1px solid white;
    }
`

function Pesquisa() {
  const [ livrosPesquisados, setLivrosPesquisados ] = useState([])
  console.log(livrosPesquisados)

  return (
    <PesquisaContainer> 
        {/* precisa usar section para nao dar erro*/}
      <h2>Já sabe por onde começar?</h2>
      <h3>Encontre seu livro em nossa instante</h3>
      <Input placeholder="Escreva sua próxima leitura"
             onBlur={evento => {
                const textoDigitado = evento.target.value;
                const resultadoPesquisa = livros.filter(livro => livro.nome.includes (textoDigitado));
                setLivrosPesquisados(resultadoPesquisa)
                // filtra e retorna se tem aquele livro do texto digitado 
             }}
      
      />
      {/* iremos mapear */}
      {livrosPesquisados.map( livro => (
      <Resultado>
        <p>{livro.nome}</p>
        <img src={livro.src}/>
      </Resultado> ))

      }
    </PesquisaContainer>
  );
}

export default Pesquisa;

// estado de componente variaveis mutaveis desses componentes usamos