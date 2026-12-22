import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./login.css";

const subjects = [
  { name: "Python", progress: 75, color: "violet" },
  { name: "HTML e CSS", progress: 60, color: "blue" },
  { name: "Banco de Dados", progress: 45, color: "mint" },
  { name: "JavaScript", progress: 30, color: "orange" },
  { name: "Algoritmos", progress: 80, color: "pink" },
];

const copy = {
  login: {
    title: "Entrar no StudyFlow",
    subtitle: "Continue de onde você parou.",
    submit: "Entrar",
    busy: "Entrando…",
    switchText: "Ainda não tem conta?",
    switchButton: "Criar conta",
    autocomplete: "current-password",
  },
  register: {
    title: "Criar sua conta",
    subtitle: "Leva menos de um minuto.",
    submit: "Criar conta",
    busy: "Criando conta…",
    switchText: "Já tem conta?",
    switchButton: "Entrar",
    autocomplete: "new-password",
  },
};

function Brand({ light = false }) {
  return (
    <a className={`brand${light ? " brand--light" : ""}`} href="#inicio" aria-label="StudyFlow, início">
      <img src="/studyflow-logo.svg" alt="" />
      <span>Study<span>Flow</span></span>
    </a>
  );
}

function ProgressPanel() {
  return (
    <aside className="story" aria-label="Exemplo de progresso nas disciplinas">
      <div className="story__glow story__glow--one" />
      <div className="story__glow story__glow--two" />
      <header className="story__top">
        <Brand light />
        <span className="story__kicker"><i /> SEU ESPAÇO DE APRENDIZADO</span>
      </header>

      <div className="story__content">
        <span className="overline">UM PASSO DE CADA VEZ</span>
        <h1>Veja o quanto<br />você já <em>avançou.</em></h1>
        <p>Seus planos, tarefas e conquistas em um só lugar. Continue de onde parou.</p>

        <section className="progress-card" aria-label="Exemplo de progresso por disciplina">
          <div className="progress-card__head"><span>Seu ritmo de hoje</span><strong><i /> EM MOVIMENTO</strong></div>
          <div className="progress-card__items">
            {subjects.map((subject, index) => (
              <div className={`subject subject--${subject.color}`} key={subject.name} style={{ "--row": index }}>
                <span>{subject.name}</span><b>{subject.progress}%</b>
                <span className="subject__track"><i style={{ "--progress": `${subject.progress}%` }} /></span>
              </div>
            ))}
          </div>
          <div className="progress-card__foot"><span>✦</span> Consistência vale mais que pressa.</div>
        </section>
      </div>

      <footer className="story__foot"><span>Aprender no seu ritmo.</span><span>Fluir no seu plano <b>↗</b></span></footer>
      <div className="orbit orbit--one" aria-hidden="true"><i /></div>
      <div className="orbit orbit--two" aria-hidden="true"><i /></div>
    </aside>
  );
}

function LoginForm() {
  const [mode, setMode] = useState(location.hash === "#cadastro" ? "register" : "login");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const text = copy[mode];

  useEffect(() => {
    document.title = `${mode === "login" ? "Entrar" : "Criar conta"} | StudyFlow`;
  }, [mode]);

  function changeMode() {
    const next = mode === "login" ? "register" : "login";
    setMode(next);
    setError(null);
    setFieldErrors({});
    document.title = `${next === "login" ? "Entrar" : "Criar conta"} | StudyFlow`;
    try {
      history.replaceState(null, "", next === "register" ? "#cadastro" : location.pathname + location.search);
    } catch { /* Alguns navegadores bloqueiam essa atualização em file://. */ }
  }

  function clearFieldError(field) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setError(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setFieldErrors({});
    const data = new FormData(event.currentTarget);
    const credentials = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      password: String(data.get("password") || ""),
      remember,
    };
    if (mode === "register" && credentials.password !== data.get("confirm")) {
      setFieldErrors({ confirm: "As senhas não são iguais. Digite a mesma senha nos dois campos." });
      event.currentTarget.elements.confirm.focus();
      return;
    }

    setBusy(true);
    try {
      if (mode === "register") await window.Auth.register(credentials);
      else await window.Auth.login(credentials);
      window.location.assign("index.html");
    } catch (cause) {
      setBusy(false);
      if (cause?.name === "AuthError" && cause.field) setFieldErrors({ [cause.field]: cause.message });
      else setError(cause?.message || "Algo deu errado. Tente novamente em instantes.");
    }
  }

  function handleDemo() {
    setError(null);
    try {
      window.Auth.demoLogin();
      window.location.assign("index.html");
    } catch (cause) {
      setError(cause?.message || "Não foi possível abrir a conta de demonstração.");
    }
  }

  return (
    <main className="access">
      <div className="access__mobile-brand"><Brand /></div>
      <section className="form-wrap" aria-labelledby="auth-title">
        <div className="welcome-icon" aria-hidden="true"><span>↗</span></div>
        <span className="overline overline--purple">BOM TER VOCÊ DE VOLTA</span>
        <h2 id="auth-title">{text.title.split("StudyFlow")[0]}{mode === "login" && <span>StudyFlow</span>}</h2>
        <p className="form-intro">{text.subtitle}</p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {mode === "register" && <Field id="name" label="Nome" name="name" autoComplete="name" error={fieldErrors.name} onChange={() => clearFieldError("name")} />}
          <Field id="email" label="E-mail" name="email" type="email" autoComplete="email" inputMode="email" placeholder="voce@exemplo.com" error={fieldErrors.email} onChange={() => clearFieldError("email")} />

          <div className="field">
            <label htmlFor="password">Senha</label>
            <div className={`input-wrap${fieldErrors.password ? " input-wrap--error" : ""}`}>
              <Icon type="lock" />
              <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete={text.autocomplete} placeholder="Sua senha" aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? "password-error" : mode === "register" ? "password-hint" : undefined} required onChange={() => clearFieldError("password")} />
              <button className="show-password" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}>{showPassword ? "Ocultar" : "Mostrar"}</button>
            </div>
            {mode === "register" && !fieldErrors.password && <p className="field-hint" id="password-hint">Use pelo menos 8 caracteres.</p>}
            {fieldErrors.password && <p className="field-error" id="password-error">{fieldErrors.password}</p>}
          </div>

          {mode === "register" && <Field id="confirm" label="Repita a senha" name="confirm" type={showPassword ? "text" : "password"} autoComplete="new-password" error={fieldErrors.confirm} onChange={() => clearFieldError("confirm")} />}

          {mode === "login" && <div className="form-options">
            <label className="remember"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span className="checkbox" /> Manter conectado neste navegador</label>
            <button className="text-button" type="button" onClick={() => setError("Para redefinir sua senha, fale com quem administra esta instalação do StudyFlow.")}>Esqueceu a senha?</button>
          </div>}

          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="submit" type="submit" disabled={busy}>{busy ? text.busy : text.submit}<span>→</span></button>
          {mode === "login" && <button className="demo" type="button" onClick={handleDemo} disabled={busy}>Explorar conta de demonstração</button>}
        </form>

        <p className="switch"><span>{text.switchText}</span> <button type="button" onClick={changeMode}>{text.switchButton} <span>↗</span></button></p>
        <p className="privacy"><span>◈</span> {mode === "login" ? "Modo demonstração: os dados ficam salvos só neste navegador." : "Suas informações ficam protegidas neste navegador."}</p>
      </section>
      <div className="access__bottom"><Brand /><span>Feito para aprender com leveza <b>✳</b></span></div>
    </main>
  );
}

function Field({ id, label, name, type = "text", autoComplete, inputMode, placeholder, error, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`input-wrap${error ? " input-wrap--error" : ""}`}>
        <Icon type={id === "email" ? "mail" : "user"} />
        <input id={id} name={name} type={type} autoComplete={autoComplete} inputMode={inputMode} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} required onChange={onChange} />
      </div>
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function Icon({ type }) {
  if (type === "mail") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m5 7 7 5.5L19 7"/></svg>;
  if (type === "user") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10" width="15" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/></svg>;
}

function App() {
  return <div className="studyflow-auth"><ProgressPanel /><LoginForm /></div>;
}

window.Auth.redirectIfLoggedIn();
createRoot(document.getElementById("root")).render(<App />);
