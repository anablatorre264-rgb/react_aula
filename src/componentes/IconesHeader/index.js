import perfil from '../../imagens/perfil.svg';
import sacola from '../../imagens/sacola.svg';
import styled from 'styled-components';

const Icone = styled.li`
  margin-right: 40px;
  width: 25px;
`
const Icones = styled.ul`
  display: flex;
  align-items: center;
  margin-right: 10px;
`

const icones = [perfil, sacola];

function IconesHeader() {
    return (
        <Icones>
            {icones.map((icone) => (
                <Icone><img src={icone} alt='ícone'></img></Icone>
                // antes era <li> agora que eu estilizei eu uso o <Icone> - minha tag estilizada.
            ))}
        </Icones>
        // antes era <ul> agora que eu estilizei eu uso o <Icones> - minha tag estilizada.
    )
}

export default IconesHeader;