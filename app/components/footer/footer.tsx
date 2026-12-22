
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-about">
          <Link href="/" className="footer-brand">
            <Image
              src="/logo-linus.webp"
              alt="Linus-Comercial"
              width={45}
              height={45}
            />
            <span>
              LINUS<span className="brand-highlight">-COMERCIAL</span>
            </span>
          </Link>

          <p>
            Tecnologia, equipamentos e soluções digitais
            para profissionais, empreendedores e empresas
            em Angola.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explorar</h3>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/computadores">Computadores</Link>
          <Link href="/smartphones">Smartphones</Link>
          <Link href="/acessorios">Acessórios</Link>
        </div>

        <div className="footer-column">
          <h3>Empresa</h3>
          <Link href="/servicos">Serviços</Link>
          <Link href="/empresas">Soluções empresariais</Link>
          <a href="https://wa.me/244931188804">
            Contactar-nos
          </a>
          <Link href="/sobre-nos">Sobre Nós</Link>
        </div>

        <div className="footer-column">
          <h3>Contactos</h3>
          <span>Benguela, Angola</span>
          <a href="https://wa.me/244931188804">
            +244 931 188 804
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Linus-Comercial. Todos os direitos reservados.</p>
        <span>Tecnologia com propósito.</span>
      </div>
    </footer>
  );
}
