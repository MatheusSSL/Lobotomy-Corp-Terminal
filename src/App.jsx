import { useState } from 'react';
import './App.css';
import '@fontsource/norwester';
import LCL from './assets/Site-logo.webp';
import { ABNORMALITIES_DATA, EGO_DATA } from './dadosTerminal';

function App() {
  const [autenticado, setAutenticado] = useState(false);
  const [verificando, setVerificando] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [abaAtiva, setAbaAtiva] = useState('abnormalities');
  const [filtroRisco, setFiltroRisco] = useState('TODOS');
  const [desbloqueados, setDesbloqueados] = useState({});


  const USUARIO_CORRETO = 'MANAGER X';
  const SENHA_CORRETA = 'FaceTheFear';

  function handleLogin(e) {
    e.preventDefault();
    setErro('');
    setVerificando(true);

    setTimeout(() => {
      if (usuario.trim().toUpperCase() === USUARIO_CORRETO && senha === SENHA_CORRETA) {
        setAutenticado(true);
      } else {
        setErro('ACESSO NEGADO: CREDENCIAIS INVÁLIDAS');
      }
      setVerificando(false);
    }, 1000);
  }

   function alternarObservacao(id) {
    setDesbloqueados((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  }

  const abnormalitiesFiltradas =
    filtroRisco === 'TODOS'
      ? ABNORMALITIES_DATA
      : ABNORMALITIES_DATA.filter((item) => item.risco === filtroRisco);

  if (!autenticado) {
    return (
      <div className='LScreen'>
        <form className='Terminal' onSubmit={handleLogin}>
          <img src={LCL} alt="Lobotomy Corp" className='LoginLogo' />

          <h2 className='TerminalTitle'>LOBOTOMY CORPORATION</h2>
          <p className='TerminalSub'>FACE THE FEAR, BUILD THE FUTURE</p>

          <div className='BarraStatus'>
            <span>STATUS: ACESSO RESTRITO // NÍVEL SEPHIRAH</span>
          </div>

          <div className='inputG'>
            <label>ID DO GERENTE:</label>
            <input
              type="text" placeholder='Ex: BOM-BOM' value={usuario} onChange={(e) => setUsuario(e.target.value)} required
            />
          </div>

          <div className='inputG'>
            <label>CHAVE DE AUTORIZAÇÃO:</label>
            <input type="password" placeholder='Digite a chave de acesso' value={senha} onChange={(e) => setSenha(e.target.value)} required
            />
          </div>

          {erro && <p className='erroMSG'>{erro}</p>}

          <button type='submit' className='acessar' disabled={verificando}>
            {verificando ? 'VALIDANDO CREDENCIAIS...' : '[ INICIAR SESSÃO ]'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <header>
          <img className='Logo' src={LCL} alt="LOBOTOMY CORPORATION" />
          <div className='Lemas'>
            <h1 className='Title'>LOBOTOMY CORPORATION</h1>
            <p className='FTFB'>FACE THE FEAR, BUILD THE FUTURE</p>
          </div>

        <button className='exit' onClick={() => setAutenticado(false)}>
          [ ENCERRAR SESSÃO ]
        </button>
      </header>

      <nav className='TerminalNav'>
        <button
          className={abaAtiva === 'abnormalities' ? 'NavBut active' : 'NavBut'} onClick={() => setAbaAtiva('abnormalities')}>[01] ABNORMALITIES
        </button>

        <button
          className={abaAtiva === 'ego' ? 'NavBut active' : 'NavBut'} onClick={() => setAbaAtiva('ego')}>[02] EQUIPAMENTOS E.G.O
        </button>

        <button
          className={abaAtiva === 'emergencias' ? 'NavBut active' : 'NavBut'} onClick={() => setAbaAtiva('emergencias')}>[03] EMERGÊNCIAS
        </button>

        <button
          className={abaAtiva === 'lore' ? 'NavBut active' : 'NavBut'} onClick={() => setAbaAtiva('lore')}>[04] A L CORP.
        </button>
      </nav>

      <main className='TerminalM'>
        {abaAtiva === 'abnormalities' && (
          <section>
            <div className='section-header'>
              <div>
                <h2 className='section-title'>BANCO DE DADOS // ABNORMALITIES</h2>
                <p className='section-desc'>Selecione o nível de risco ou desbloqueie os registros de observação.</p>
              </div>

              <div className='filtros-risco'>
                {['TODOS', 'ZAYIN', 'TETH', 'HE', 'WAW', 'ALEPH'].map((nivel) => (
                  <button key={nivel} className={filtroRisco === nivel ? `filtro-btn active risco-${nivel}` : 'filtro-btn'} onClick={() => setFiltroRisco(nivel)}>{nivel}</button>
                ))}
              </div>
            </div>


            <div className='cards-grid'>
              {abnormalitiesFiltradas.map((abno) => {
                const aberto = !!desbloqueados[abno.id];
                return (
                  <article key={abno.id} className={`abno-card borda-${abno.risco}`}>
                    <div className='card-top'>
                      <span className='abno-code'>{abno.id}</span>
                      <span className={`risk-badge risco-${abno.risco}`}>{abno.risco}</span>
                    </div>

                    <h3 className='abno-name'>{abno.nome}</h3>
                    <p className='abno-resumo'>{abno.resumo}</p>

                    <div className='abno-stats'>
                      <span><strong>DANO:</strong> {abno.danoTrabalho}</span>
                      <span><strong>QLIPHOTH:</strong> {abno.qliphoth}</span>
                      <span><strong>PE-BOXES:</strong> {abno.peBoxes}</span>
                    </div>

                    {aberto ? (
                      <div className='diretriz-box'>
                        <p><strong>PREFERÊNCIA:</strong> {abno.preferencia}</p>
                        <p className='diretriz-texto'><strong>DIRETRIZ:</strong> {abno.diretriz}</p>
                      </div>
                    ) : (
                      <div className='redacted-box'>
                        [ DADOS DE CONTENÇÃO BLOQUEADOS — NÍVEL DE OBSERVAÇÃO INSUFICIENTE ]
                      </div>
                    )}

                    <button className='obs' onClick={() => alternarObservacao(abno.id)}>
                      {aberto ? '[ OCULTAR DIRETRIZES ]' : `[ DESBLOQUEAR OBSERVAÇÃO (${abno.peBoxes} PE) ]`}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {abaAtiva === 'ego' && (
          <section>
            <div className='section-header'>
              <div>
                <h2 className='section-title'>ARSENAL // EQUIPAMENTOS E.G.O</h2>
                <p className='section-desc'>Armamentos e trajes extraídos do subconsciente das Anormalidades.</p>
              </div>
            </div>

            <div className='cards-grid'>
              {EGO_DATA.map((ego) => (
                <article key={ego.nome} className={`abno-card borda-${ego.risco}`}>
                  <div className='card-top'>
                    <span className='abno-code'>ORIGEM: {ego.origem}</span>
                    <span className={`risk-badge risco-${ego.risco}`}>{ego.risco}</span>
                  </div>

                  <h3 className='abno-name'>E.G.O // {ego.nome}</h3>

                  <div className='ego-specs'>
                    <p><strong>ARMA:</strong> {ego.arma}</p>
                    <p><strong>TRAJE:</strong> {ego.traje}</p>
                    <p><strong>REQUISITO:</strong> {ego.requisito}</p>
                    <p className='ego-efeito'><strong>PASSIVA:</strong> {ego.efeito}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {abaAtiva === 'emergencias' && (
          <section>
            <h2 className='section-title'>PROTOCOLOS // EMERGÊNCIAS E BREACH</h2>
            <p className='section-desc'>Diretrizes de supressão e níveis de alerta de Trombeta.</p>
          </section>
        )}

        {abaAtiva === 'lore' && (
          <section>
            <h2 className='section-title'>ARQUIVO CONFIDENCIAL // A L CORP.</h2>
            <p className='section-desc'>Registros sobre a fundação da Asa, a produção de Enkephalin e a instalação.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;