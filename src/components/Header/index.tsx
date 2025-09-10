import '../../app/globals.css'
import { Navbar } from '../Navbar'
import { SignatureForm } from '../SignatureForm'

import './styles.css'

export function Header() {
  return (
    <header>
      <Navbar />
      <div className='slogan-container'>
        <h1 className='slogan'>Simplifique Seus Estudos</h1>
        <p className='description'>
          Deixe que nós fazemos a curadoria para você. Assine nossa plataforma e
          receba todos os meses um ebook novo de programação.
        </p>
      </div>
      <div className='signature-container'>
        <SignatureForm />
        <p>Comece sua assinatura agora mesmo. Cancele quando quiser. </p>
      </div>
    </header>
  )
}
