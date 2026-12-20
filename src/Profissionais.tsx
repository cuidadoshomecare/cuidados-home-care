import React from 'react'
import { ArrowRight, Mail, MessageCircle, CheckCircle2 } from 'lucide-react'
import { SiteLayout } from './SiteLayout'

const whatsapp='5511982339558'
function sendWhatsApp(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  const lines=Array.from(data.entries()).map(([key,value])=>key+': '+value)
  const message='Olá! Vim pela área de profissionais do site Cuidados Home Care e gostaria de apresentar meu perfil e enviar meu currículo.\n'+lines.join('\n')+'\n\nVou anexar meu currículo nesta conversa.'
  window.open('https://wa.me/'+whatsapp+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')
}
export default function Profissionais(){return <SiteLayout><main>
  <section className="inner-hero professional-hero">
    <span className="inner-eyebrow">OPORTUNIDADES E PARCERIAS</span>
    <h1>Seu talento pode fazer parte de uma equipe que <em>cuida.</em></h1>
    <p>Se você é cuidador(a) ou profissional da área da saúde e deseja trabalhar conosco, este é o espaço para apresentar sua experiência e enviar seu currículo.</p>
    <a className="button button-dark" href="#enviar-curriculo">Enviar meu currículo <ArrowRight size={18}/></a>
  </section>
  <section className="page-section professional-content">
    <div className="professional-intro">
      <span className="inner-eyebrow">FALE COM A NOSSA EQUIPE</span>
      <h2>Vamos conhecer sua <em>trajetória?</em></h2>
      <p>Valorizamos profissionais comprometidos com um cuidado humano, respeitoso e responsável. Conte um pouco sobre sua experiência e envie seu currículo diretamente à nossa equipe.</p>
      <div className="professional-benefits">
        <div><CheckCircle2/><span>Cadastro aberto a profissionais de diferentes áreas</span></div>
        <div><CheckCircle2/><span>Envio do currículo pelo WhatsApp ou e-mail</span></div>
        <div><CheckCircle2/><span>Contato para avaliação de futuras oportunidades</span></div>
      </div>
      <div className="resume-alternatives">
        <a href="https://wa.me/5511982339558?text=Ol%C3%A1!%20Vim%20pela%20%C3%A1rea%20de%20profissionais%20do%20site%20Cuidados%20Home%20Care%20e%20gostaria%20de%20enviar%20meu%20curr%C3%ADculo." target="_blank" rel="noreferrer"><MessageCircle/> Enviar currículo pelo WhatsApp</a>
        <a href="mailto:cuidadoshomecareoficial@gmail.com?subject=Apresenta%C3%A7%C3%A3o%20profissional%20-%20Curr%C3%ADculo"><Mail/> Enviar currículo por e-mail</a>
        <small>Ao abrir a conversa ou o e-mail, anexe seu currículo em PDF, DOC ou DOCX antes de enviar.</small>
      </div>
    </div>
    <div className="form-panel professional-panel" id="enviar-curriculo">
      <span className="inner-eyebrow">APRESENTE SEU PERFIL</span>
      <h2>Conte sobre sua <em>experiência.</em></h2>
      <p>Preencha os dados abaixo. Ao continuar, o WhatsApp abrirá com sua apresentação pronta. Depois, basta anexar o currículo na conversa.</p>
      <form onSubmit={sendWhatsApp}>
        <label>Nome completo *<input name="Nome completo" required placeholder="Seu nome completo"/></label>
        <div className="form-row">
          <label>Telefone / WhatsApp *<input name="Telefone" required type="tel" placeholder="(00) 00000-0000"/></label>
          <label>E-mail *<input name="E-mail" required type="email" placeholder="voce@exemplo.com"/></label>
        </div>
        <label>Área de atuação *<select name="Área de atuação" required defaultValue=""><option value="" disabled>Selecione sua área</option><option>Cuidador(a) de idosos</option><option>Técnico(a) de enfermagem</option><option>Enfermeiro(a)</option><option>Fisioterapeuta</option><option>Terapeuta ocupacional</option><option>Outro profissional</option></select></label>
        <div className="form-row">
          <label>Formação / qualificação<input name="Formação" placeholder="Cursos e formação"/></label>
          <label>Tempo de experiência<input name="Experiência" placeholder="Ex.: 3 anos"/></label>
        </div>
        <label>Cidade e região de atendimento<input name="Região de atendimento" placeholder="Onde você pode atuar?"/></label>
        <label>Conte um pouco sobre sua experiência<textarea name="Apresentação" rows={3} placeholder="Fale brevemente sobre sua trajetória e disponibilidade..."/></label>
        <label className="privacy-consent"><input type="checkbox" name="Consentimento" value="Autorizo o uso dos dados para contato sobre oportunidades" required/> <span>Autorizo o uso dos dados enviados para avaliação do meu perfil e contato sobre oportunidades.</span></label>
        <button className="button button-dark form-submit" type="submit">Continuar e anexar currículo <ArrowRight size={18}/></button>
        <small>O WhatsApp não anexa o arquivo automaticamente: depois que a conversa abrir, selecione o ícone de anexo e inclua seu currículo. O cadastro não garante contratação.</small>
      </form>
    </div>
  </section>
</main></SiteLayout>}
