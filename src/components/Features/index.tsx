import Image from 'next/image'
import FeaturesIlustrationDesktop from '../../assets/features-desktop.svg'
import FeaturesIlustrationMobile from '../../assets/features-mobile.svg'
import './styles.css'

export function Features() {
  return (
    <div>
      <h4 className='feature-title'>Como funciona?</h4>
      <Image
        className='feature-illustration mobile'
        src={FeaturesIlustrationMobile}
        alt='Features'
        width={353}
        height={150}
      />
      <Image
        className='feature-illustration desktop'
        src={FeaturesIlustrationDesktop}
        alt='Features'
        width={353}
        height={150}
      />
    </div>
  )
}
