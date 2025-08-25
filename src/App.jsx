import './index.css';

export default function App() {
  return (
    <div className="app-container">
      <div className="header">
        <span className="time">09:46</span>
        <span className="icons">📶 📡 🔋</span>
      </div>

      <div className="profile-section">
        <button className="close-btn">✕</button>
        <div className="profile-info">
          <h2>William Nunes</h2>
          <p className="rating">⭐ 5.00</p>
        </div>
        <div> 
          <img className="profile-pic" src='/profilepic.png' alt="" /></div>
      </div>

      <div className="buttons">
        <button>Ajuda</button>
        <button>Pagamento</button>
        <button>Viagens</button>
      </div>

      <div className="promo">
        <h3>Uber Pass</h3>
        <p>Grátis por 1 semana</p>
      </div>

      <div className="security-check">
        <p>Checagem de segurança</p>
        <span>Ative recursos adicionais para melhorar seu perfil de segurança</span>
        <div className="progress-bar">
          <div className="progress" style={{ width: '33%' }}></div>
        </div>
        <p className="progress-text">1/3</p>
      </div>

      <ul className="menu">
        <li>📩 Mensagens</li>
        <li>⚙️ Configurações</li>
        <li>👤 Dirija ou faça entregas com o app da Uber</li>
        <li>ℹ️ Jurídico</li>
      </ul>
    </div>
  );
}
