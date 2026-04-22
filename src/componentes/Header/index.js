import './estilo.css'
import IconesHeader from '../IconesHeader';
import Logo from '../Logo';
import OpcoesHeader from '../OpcoesHeader';

function Header() {
    return (
        <header className="App-header">
            <Logo />
            <OpcoesHeader />{/* {um componente cria uma tag. */}
            <IconesHeader />
        </header>
    )
}

export default Header