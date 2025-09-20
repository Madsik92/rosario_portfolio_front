import '../../index.css'
import './navbar.css'

function Navbar() {
    return (
        <>
            <div className="w-full flex justify-center navbar-container py-3">
                <div className="flex w-11/12 justify-between items-center max-w-7xl">

                    <div className="flex items-center gap-2">
                        <img src="/public/icon.gato.escuro.svg" alt="Logo Rosario.dev" className="w-9 h-9" />
                        <span className='uppercase'>Rosario.dev</span>
                    </div>


                    <div className="flex gap-7">
                        <p>Home</p>
                        <p>Serviços</p>
                        <p>Projetos</p>
                        <p>Sobre mim</p>
                        <p>Contato</p>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Navbar