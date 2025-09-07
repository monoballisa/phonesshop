export default function Home() {
  return (
    <div className="home-page">
      <h1>Добро пожаловать в панель управления!</h1>
      <p>Здесь вы можете отслеживать основные показатели системы.</p>

      <div className="stats-cards">
        <div className="card">
          <h3>Пользователи</h3>
          <p>1500</p>
        </div>
        <div className="card">
          <h3>Активные сессии</h3>
          <p>245</p>
        </div>
        <div className="card">
          <h3>Доход</h3>
          <p>$12,300</p>
        </div>
        <div className="card">
          <h3>Расходы</h3>
          <p>$5,400</p>
        </div>
      </div>

      <div className="charts">
        <div className="chart">
          <h3>Доходы по месяцам</h3>
          {/* Место для графика */}
        </div>
        <div className="chart">
          <h3>Регистрация пользователей</h3>
          {/* Место для графика */}
        </div>
      </div>
    </div>
  );
}
