import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/incidents/${id}`)
      .then(res => setIncident(res.data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleChange = (e) => setIncident({ ...incident, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/incidents/${id}`, incident);
    navigate('/');
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!incident) return null;

  return (
    <div className="container">
      <div className="nav">
        <h1>Редактирование</h1>
        <div className="nav-links">
          <Link to="/">Назад</Link>
        </div>
      </div>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Дата</label><input type="date" name="incidentDate" value={incident.incidentDate} onChange={handleChange} required /></div>
          <div className="form-group"><label>Отделение</label><input type="text" name="branch" value={incident.branch} onChange={handleChange} required /></div>
          <div className="form-group">
            <label>Серьезность</label>
            <select name="severity" value={incident.severity} onChange={handleChange}>
              <option>Критический</option><option>Высокий</option><option>Средний</option><option>Низкий</option>
            </select>
          </div>
          <div className="form-group">
            <label>Тип</label>
            <select name="type" value={incident.type} onChange={handleChange}>
              <option>Система</option><option>Вредоносное ПО</option><option>Стороннее ПО</option>
              <option>Аппаратное обеспечение</option><option>Человеческий фактор</option>
            </select>
          </div>
          <div className="form-group">
            <label>Источник</label>
            <select name="source" value={incident.source} onChange={handleChange}>
              <option>Внутреннее обнаружение</option><option>Внешнее обнаружение</option>
              <option>Сообщение клиента</option><option>Плановый аудит</option>
            </select>
          </div>
          <div className="form-group">
            <label>Причина</label>
            <select name="cause" value={incident.cause} onChange={handleChange}>
              <option>Человеческий фактор</option><option>Фишинг</option><option>Фишинговая атака</option>
              <option>Ошибка обновления</option><option>Сбой оборудования</option>
              <option>Нарушение настроек</option><option>Ошибка интеграции</option><option>Кибератака</option>
            </select>
          </div>
          <div className="form-group"><label>Потери (руб)</label><input type="number" name="financialLoss" value={incident.financialLoss} onChange={handleChange} min="0" /></div>
          <button type="submit" className="btn-submit">Сохранить</button>
        </form>
      </div>
    </div>
  );
};

export default Detail;