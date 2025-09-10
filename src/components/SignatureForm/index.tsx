import './styles.css'

export function SignatureForm() {
  return (
    <form className='form-container'>
      <input
        required={true}
        className='form-input'
        type='email'
        placeholder='Coloque seu email'
      />
      <button type='submit' className='btn-dark'>
        Assine Agora
      </button>
    </form>
  )
}
