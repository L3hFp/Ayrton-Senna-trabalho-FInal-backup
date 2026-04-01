// pages/TermsPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/LegalPages.css';

const TermsPage = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <div className="legal-header">
          <h1>Termos de Serviço</h1>
          <p>Última atualização: 2024</p>
        </div>

        <div className="legal-content">
          <section>
            <h2>1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e usar o site Senna Store, você concorda em cumprir e estar 
              vinculado a estes Termos de Serviço. Se você não concordar com qualquer 
              parte destes termos, não use nosso site.
            </p>
          </section>

          <section>
            <h2>2. Uso do Site</h2>
            <p>
              Você concorda em usar o site apenas para fins legais e de maneira que 
              não infrinja os direitos de terceiros ou restrinja seu uso do site.
            </p>
            <ul>
              <li>Não use o site de forma fraudulenta ou ilegal</li>
              <li>Não tente acessar áreas restritas do site</li>
              <li>Não interfira no funcionamento normal do site</li>
              <li>Não use bots ou scrapers sem autorização</li>
            </ul>
          </section>

          <section>
            <h2>3. Contas de Usuário</h2>
            <p>
              Ao criar uma conta, você é responsável por manter a confidencialidade 
              de suas credenciais. Você concorda em aceitar responsabilidade por 
              todas as atividades que ocorrem em sua conta.
            </p>
          </section>

          <section>
            <h2>4. Produtos e Compras</h2>
            <p>
              Todos os produtos estão sujeitos à disponibilidade. Reservamos o 
              direito de limitar as quantidades de qualquer produto. Os preços 
              estão sujeitos a alterações sem aviso prévio.
            </p>
          </section>

          <section>
            <h2>5. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo do site (logos, textos, imagens) é propriedade da 
              Senna Store ou de seus licenciadores e está protegido por leis de 
              direitos autorais.
            </p>
          </section>

          <section>
            <h2>6. Limitação de Responsabilidade</h2>
            <p>
              A Senna Store não será responsável por danos indiretos, incidentais 
              ou consequenciais resultantes do uso ou incapacidade de uso do site.
            </p>
          </section>

          <section>
            <h2>7. Alterações nos Termos</h2>
            <p>
              Reservamos o direito de modificar estes termos a qualquer momento. 
              Alterações entram em vigor imediatamente após a publicação.
            </p>
          </section>

          <section>
            <h2>8. Contato</h2>
            <p>
              Dúvidas sobre estes termos? Entre em contato:{' '}
              <a href="mailto:contato@sennastore.com">contato@sennastore.com</a>
            </p>
          </section>
        </div>

        <div className="legal-footer">
          <Link to="/auth" className="back-button">
            ← Voltar para Cadastro
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;