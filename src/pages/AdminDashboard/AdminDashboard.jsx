import React from "react";
import {
  FaArrowUp,
  FaArrowDown,
  FaUsers,
  FaShoppingCart,
} from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <div className="dashboard">
      {/* Карточки KPI */}
      <div className="dashboard-cards">
        <div className="card">
          <FaArrowUp className="icon income" />
          <div>
            <h3>Доход</h3>
            <p>$12,450</p>
          </div>
        </div>
        <div className="card">
          <FaArrowDown className="icon expense" />
          <div>
            <h3>Расходы</h3>
            <p>$7,320</p>
          </div>
        </div>
        <div className="card">
          <FaUsers className="icon users" />
          <div>
            <h3>Пользователи</h3>
            <p>1,245</p>
          </div>
        </div>
        <div className="card">
          <FaShoppingCart className="icon orders" />
          <div>
            <h3>Заказы</h3>
            <p>324</p>
          </div>
        </div>
      </div>

      {/* Графики */}
      <div className="dashboard-charts">
        <div className="chart-card">
          <h3>Доход по месяцам</h3>
          <div className="chart-placeholder">[График здесь]</div>
        </div>
        <div className="chart-card">
          <h3>Расходы по месяцам</h3>
          <div className="chart-placeholder">[График здесь]</div>
        </div>
        <div className="chart-card">
          <h3>Новые пользователи</h3>
          <div className="chart-placeholder">[График здесь]</div>
        </div>
        <div className="chart-card">
          <h3>Количество заказов</h3>
          <div className="chart-placeholder">[График здесь]</div>
        </div>
      </div>
    </div>
  );
}
