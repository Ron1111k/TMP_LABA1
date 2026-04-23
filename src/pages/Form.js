import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Form = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    incidentDate: new Date().toISOString().split('T')[0],
    branch: '',
    severity: 'Средний',
    type: 'Система',
    source: 'Внутреннее обнаружение',
    cause: 'Человеческий фактор',
    financialLoss: 0
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.branch) return alert('Заполните отделение');
    await axios.post('http://localhost:5000/incidents', form);
    navigate('/');
  };

  return (
    <div className="container">
      <div className="nav">
        <h1>Новый инцидент</h1>
        <div className="nav-links">
          <Link to="/">Назад</Link>
        </div>
      </div>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Дата</label><input type="date" name="incidentDate" value={form.incidentDate} onChange={handleChange} required /></div>
          <div className="form-group"><label>Отделение</label><input type="text" name="branch" value={form.branch} onChange={handleChange} required /></div>
          <div className="form-group">
            <label>Серьезность</label>
            <select name="severity" value={form.severity} onChange={handleChange}>
              <option>Критический</option><option>Высокий</option><option>Средний</option><option>Низкий</option>
            </select>
          </div>
          <div className="form-group">
            <label>Тип</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option>Система</option><option>Вредоносное ПО</option><option>Стороннее ПО</option>
              <option>Аппаратное обеспечение</option><option>Человеческий фактор</option>
            </select>
          </div>
          <div className="form-group">
            <label>Источник</label>
            <select name="source" value={form.source} onChange={handleChange}>
              <option>Внутреннее обнаружение</option><option>Внешнее обнаружение</option>
              <option>Сообщение клиента</option><option>Плановый аудит</option>
            </select>
          </div>
          <div className="form-group">
            <label>Причина</label>
            <select name="cause" value={form.cause} onChange={handleChange}>
              <option>Человеческий фактор</option><option>Фишинг</option><option>Фишинговая атака</option>
              <option>Ошибка обновления</option><option>Сбой оборудования</option>
              <option>Нарушение настроек</option><option>Ошибка интеграции</option><option>Кибератака</option>
            </select>
          </div>
          <div className="form-group"><label>Потери (руб)</label><input type="number" name="financialLoss" value={form.financialLoss} onChange={handleChange} min="0" /></div>
          <button type="submit" className="btn-submit">Добавить</button>
        </form>
      </div>
    </div>
  );
};

export default Form;