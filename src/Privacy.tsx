import { ArrowLeft } from 'lucide-react'
import './style.css'

export default function Privacy() {
  return <main className="privacy-page">
    <a href="/"><ArrowLeft size={16}/> Voltar ao início</a>
    <div className="section-kicker">TRANSPARÊNCIA <span>✳</span></div>
    <h1>Política de <em>Privacidade</em></h1>
    <p>A Cuidados Home Care respeita a privacidade de quem visita este site, solicita informações sobre atendimento ou apresenta seu currículo. Esta política explica, de forma resumida, quais dados podem ser recebidos e para quais finalidades.</p>
    <h2>Dados enviados pelos formulários</h2>
    <p>Nos formulários de contato e de cadastro profissional, podemos receber nome, telefone, e-mail, cidade ou região, informações sobre a necessidade de atendimento, formação, experiência e, no cadastro profissional, o currículo anexado. Envie somente informações necessárias para a finalidade do formulário e evite incluir dados de saúde ou documentos pessoais que não tenham sido solicitados.</p>
    <h2>Como utilizamos as informações</h2>
    <p>Os dados de contato são utilizados para responder solicitações e avaliar a possibilidade de atendimento. Os dados e currículos enviados por profissionais são utilizados para conhecer o perfil, considerar oportunidades e realizar contato relacionado a possíveis parcerias ou processos de seleção.</p>
    <h2>Serviços de terceiros</h2>
    <p>Os formulários deste site são processados pela plataforma de hospedagem Netlify. O site também utiliza Google Analytics para compreender, de forma estatística, como as páginas são utilizadas. Ao escolher conversar pelo WhatsApp ou acessar serviços externos, o visitante passa a utilizar plataformas sujeitas às respectivas políticas de privacidade.</p>
    <h2>Compartilhamento e conservação</h2>
    <p>As informações não são publicadas no site. O acesso deve ficar restrito às pessoas responsáveis pelo atendimento e pela análise de candidaturas, além dos prestadores de serviço necessários à operação dos formulários e do site. Os dados devem ser mantidos somente pelo período necessário às finalidades informadas e às obrigações aplicáveis, com descarte adequado quando deixarem de ser necessários.</p>
    <h2>Seus direitos</h2>
    <p>Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação do tratamento, acesso, correção ou eliminação de dados, quando aplicável, além de exercer os demais direitos previstos na legislação.</p>
    <h2>Contato sobre privacidade</h2>
    <p>Para dúvidas ou solicitações relacionadas aos dados enviados pelo site, escreva para <a href="mailto:cuidadoshomecareoficial@gmail.com">cuidadoshomecareoficial@gmail.com</a>.</p>
    <p><strong>Última atualização:</strong> 20 de dezembro de 2026.</p>
    <p className="privacy-warning">Esta política descreve as finalidades e os serviços identificados na implementação do site. A empresa deve manter estas informações atualizadas de acordo com seus procedimentos internos, prazos de retenção e configurações efetivas das plataformas utilizadas.</p>
  </main>
}
