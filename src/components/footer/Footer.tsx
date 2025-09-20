import '../../index.css'
import './footer.css'
import { GithubLogo, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react";

function Footer() {

    let data = new Date().getFullYear()
    return (
        <>
            <div className='w-full flex flex-col items-center footer-container py-10 px-10'>
                <div className='flex justify-around w-full max-w-7xl'>
                    <div className='flex flex-col items-center'>
                        <img src="/logo.gato.claro.svg" alt="Logo Rosario.dev" className="w-20" />
                        <span className="uppercase text-sm mt-2">Rosario.dev</span>
                    </div>

                    <div className='flex gap-12 footer-links'>
                        <div className='flex flex-col gap-2'>
                            <h4 className='uppercase text-sm font-bold'>Localização</h4>
                            <p className='text-sm'>São Paulo - SP</p>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <h4 className='uppercase text-sm font-bold'>Navegação</h4>
                            <a href="#home" className='text-sm'>Home</a>
                            <a href="#sobre-mim" className='text-sm'>Sobre Mim</a>
                            <a href="#projetos" className='text-sm'>Projetos</a>
                            <a href="#servicos" className='text-sm'>Serviços</a>
                            <a href="#contato" className='text-sm'>Contato</a>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <h4 className='uppercase text-sm font-bold'>Redes Sociais</h4>
                            <a href="https://www.linkedin.com/in/jessica-rosario-/" target="_blank" rel="noopener noreferrer" className='text-sm flex gap-1 items-center'><LinkedinLogo size={25} weight="light" />Linkedin</a>
                            <a href="https://github.com/Madsik92" target="_blank" rel="noopener noreferrer" className='text-sm flex gap-1 items-center'><GithubLogo size={25} weight="light" />Github</a>
                            <a href="https://www.instagram.com/mad.sik/" target="_blank" rel="noopener noreferrer" className='text-sm flex gap-1 items-center'><InstagramLogo size={25} /> Instagram</a>
                        </div>
                    </div>
                </div>

                <div className='w-full flex justify-center pt-5 mt-10 text-xs footer-container border-t-1 border-t-stone-500'>
                    <p>© {data} Jessica Rosário - Todos os Direitos Reservados</p>
                </div>
            </div>
        </>
    )
}

export default Footer