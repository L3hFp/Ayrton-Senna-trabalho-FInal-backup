// pages/PrivacyPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/LegalPages.css';

const PrivacyPage = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <div className="legal-header">
          <h1>Política de Privacidade</h1>
          <p>Sua privacidade é importante para nós</p>
        </div>

        <div className="legal-content">
          <section>
            <h2>1. Informações que Coletamos</h2>
            <p>Coletamos as seguintes informações quando você usa nosso site:</p>
            <ul>
              <li><strong>Informações de cadastro:</strong> nome, e-mail, endereço</li>
              <li><strong>Informações de pagamento:</strong> processadas de forma segura</li>
              <li><strong>Dados de navegação:</strong> cookies, IP, dispositivo</li>
              <li><strong>Histórico de compras:</strong> pedidos e preferências</li>
            </ul>
          </section>

          <section>
            <h2>2. Como Usamos suas Informações</h2>
            <p>Utilizamos seus dados para:</p>
            <ul>
              <li>Processar e entregar seus pedidos</li>
              <li>Personalizar sua experiência de compra</li>
              <li>Enviar atualizações sobre pedidos e promoções</li>
              <li>Melhorar nossos produtos e serviços</li>
              <li>Prevenir fraudes e garantir segurança</li>
            </ul>
          </section>

          <section>
            <h2>3. Cookies e Tecnologias Similares</h2>
            <p>
              Usamos cookies para melhorar sua experiência. Você pode desativar 
              cookies nas configurações do navegador, mas isso pode afetar 
              funcionalidades do site.
            </p>
          </section>

          <section>
            <h2>4. Compartilhamento de Dados</h2>
            <p>
              Não vendemos suas informações pessoais. Compartilhamos dados apenas 
              com:
            </p>
            <ul>
              <li>Provedores de pagamento (processamento seguro)</li>
              <li>Serviços de entrega (envio de produtos)</li>
              <li>Ferramentas de análise (melhoria do site)</li>
              <li>Quando exigido por lei</li>
            </ul>
          </section>

          <section>
            <h2>5. Segurança dos Dados</h2>
            <p>
              Implementamos medidas de segurança técnicas e organizacionais para 
              proteger suas informações, incluindo criptografia SSL e 
              armazenamento seguro.
            </p>
          </section>

          <section>
            <h2>6. Seus Direitos</h2>
            <p>Você tem direito a:</p>
            <ul>
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir informações incorretas</li>
              <li>Solicitar exclusão de dados</li>
              <li>Revogar consentimento</li>
              <li>Exportar seus dados</li>
            </ul>
          </section>

          <section>
            <h2>7. Retenção de Dados</h2>
            <p>
              Mantemos seus dados apenas pelo tempo necessário para cumprir as 
              finalidades descritas nesta política ou conforme exigido por lei.
            </p>
          </section>

          <section>
            <h2>8. Alterações na Política</h2>
            <p>
              Podemos atualizar esta política periodicamente. Notificaremos sobre 
              mudanças significativas por e-mail ou aviso no site.
            </p>
          </section>

          <section>
            <h2>9. Contato</h2>
            <p>
              Para questões sobre privacidade:{' '}
              <a href="mailto:privacidade@sennastore.com">privacidade@sennastore.com</a>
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

export default PrivacyPage;