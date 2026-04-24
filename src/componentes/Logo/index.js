import logo from '../../imagens/logo.svg';
import styled from 'styled-components';

const LogoContainer = styled.div`
   display: flex;
   font-size: 30px;
`
const LogoImg = styled.img`
  margin-right: 10px;
`

function Logo() {
    return (
        <LogoContainer>
            <LogoImg src={logo} alt='logo'></LogoImg>
            {/* alt mostra o que é a imagem, quando ela nao carregar */}
            <p><strong>SENAI Books</strong></p>
        </LogoContainer>
    )
}

export default Logo