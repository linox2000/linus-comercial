
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <div className="header-container">

        {/* Logótipo e identidade */}
        <Link href="/" className="brand">
          <Image
            src="/logo-linus.webp"
            alt="Logótipo Linus-Comercial"
            width={55}
            height={55}
            priority
          />
          <span>
            LINUS<span className="brand-highlight">-COMERCIAL</span>
          </span>
        </Link>

        {/* Navegação principal */}
        <nav className="main-nav">
          <Link href="/">Início</Link>
         <Link href="/computadores">Computadores</Link>
          <Link href="/smartphones">Smartphones</Link>
          <Link href="/servicos">Serviços</Link>
          <Link href="/empresas">Empresas</Link>
          <Link href="/sobre-nos">Sobre Nós</Link>
        </nav>

        {/* Acções */}
        <div className="header-actions">
          <Link href="/carrinho" className="cart-link">
            Carrinho ({totalItems})
          </Link>
        </div>

      </div>
    </header>
  );
}
