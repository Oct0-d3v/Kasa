import FooterD from '../../assets/FooterDesktop.png'
import FooterM from '../../assets/FooterMobile.png'
import './Footer.scss'

function Footer() {
        return (
                <footer className="footer">
                        <picture>
                                <source media="(max-width: 375px)" srcSet={FooterM} />
                                <img src={FooterD} alt="Logo du site" className="footer_image" />
                        </picture>
                </footer>
        )
}

export default Footer