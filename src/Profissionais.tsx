import { ArrowRight, FileText, CheckCircle2 } from 'lucide-react'
import { SiteLayout } from './SiteLayout'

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
      <p>Valorizamos profissionais comprometidos com um cuidado humano, respeitoso e responsável. Preencha seus dados e anexe seu currículo para que possamos considerar seu perfil em futuras oportunidades e parcerias.</p>
      <div className="professional-benefits">
        <div><CheckCircle2/><span>Cadastro de profissionais de diferentes áreas</span></div>
        <div><CheckCircle2/><span>Envio de currículo diretamente pelo formulário</span></div>
        <div><CheckCircle2/><span>Informações para contato e avaliação de oportunidades</span></div>
      </div>
    </div>
    <div className="form-panel professional-panel" id="enviar-curriculo">
      <span className="inner-eyebrow">CADASTRO PROFISSIONAL</span>
      <h2>Envie seu <em>currículo.</em></h2>
      <p>Preencha os campos abaixo e anexe seu arquivo. Aceitamos currículo em PDF, DOC ou DOCX.</p>
      <form name="curriculo-profissionais" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" encType="multipart/form-data" action="/obrigado/">
        <input type="hidden" name="form-name" value="curriculo-profissionais"/>
        <input type="hidden" name="subject" value="Novo currículo recebido pelo site Cuidados Home Care"/>
        <label hidden>Não preencha este campo<input name="bot-field"/></label>
        <label>Nome completo *<input name="nome" required placeholder="Seu nome completo"/></label>
        <div className="form-row">
          <label>Telefone / WhatsApp *<input name="telefone" required type="tel" placeholder="(00) 00000-0000"/></label>
          <label>E-mail *<input name="email" required type="email" placeholder="voce@exemplo.com"/></label>
        </div>
        <label>Área de atuação *<select name="area" required defaultValue=""><option value="" disabled>Selecione sua área</option><option>Cuidador(a) de idosos</option><option>Técnico(a) de enfermagem</option><option>Enfermeiro(a)</option><option>Fisioterapeuta</option><option>Terapeuta ocupacional</option><option>Outro profissional</option></select></label>
        <div className="form-row">
          <label>Formação / qualificação<input name="formacao" placeholder="Cursos e formação"/></label>
          <label>Tempo de experiência<input name="experiencia" placeholder="Ex.: 3 anos"/></label>
        </div>
        <label>Cidade e região de atendimento<input name="regiao" placeholder="Onde você pode atuar?"/></label>
        <label className="file-upload-label"><span>Anexe seu currículo</span><span className="file-upload-control"><FileText size={19}/> <input type="file" name="curriculo" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"/> </span><small>Formatos aceitos: PDF, DOC ou DOCX.</small></label>
        <label>Conte um pouco sobre sua experiência<textarea name="apresentacao" rows={3} placeholder="Fale brevemente sobre sua trajetória e disponibilidade..."/></label>
        <label className="privacy-consent"><input type="checkbox" name="consentimento" value="Autorizo o uso dos dados para contato sobre oportunidades" required/> <span>Autorizo o uso dos dados enviados para avaliação do meu perfil e contato sobre oportunidades.</span></label>
        <button className="button button-dark form-submit" type="submit">Enviar currículo <ArrowRight size={18}/></button>
        <small>O cadastro não garante contratação. Envie apenas informações profissionais necessárias. Seus dados serão utilizados para avaliar seu perfil e entrar em contato sobre oportunidades.</small>
      </form>
    </div>
  </section>
</main></SiteLayout>}
