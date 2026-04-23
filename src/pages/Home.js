import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [incidents, setIncidents] = useState([]);
  const [filteredIncidents, setFilteredIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterDate, setFilterDate] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('');
  const itemsPerPage = 4;
  const navigate = useNavigate();

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/incidents');
      setIncidents(res.data);
      setFilteredIncidents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = () => {
    let filtered = [...incidents];
    if (filterDate) filtered = filtered.filter(i => i.incidentDate === filterDate);
    if (filterSeverity) filtered = filtered.filter(i => i.severity === filterSeverity);
    setFilteredIncidents(filtered);
    setCurrentPage(1);
  };

  const clearFilter = () => {
    setFilterDate('');
    setFilterSeverity('');
    setFilteredIncidents(incidents);
    setCurrentPage(1);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Удалить?')) {
      await axios.delete(`http://localhost:5000/incidents/${id}`);
      fetchIncidents();
    }
  };

  const formatDate = (d) => d ? d.split('-').reverse().join('.') : '';
  const formatMoney = (m) => m === 0 ? '---' : m.toLocaleString('ru-RU') + ' ₽';

  const idxLast = currentPage * itemsPerPage;
  const idxFirst = idxLast - itemsPerPage;
  const current = filteredIncidents.slice(idxFirst, idxLast);
  const totalPages = Math.ceil(filteredIncidents.length / itemsPerPage);

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="container">
      <div className="nav">
        <h1>Инциденты</h1>
        <div className="nav-links">
          <Link to="/add">+ Добавить</Link>
        </div>
      </div>

      <div className="filter-bar">
        <input type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)} placeholder="Дата" />
        <select value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)}>
          <option value="">Все уровни</option>
          <option value="Критический">Критический</option>
          <option value="Высокий">Высокий</option>
          <option value="Средний">Средний</option>
          <option value="Низкий">Низкий</option>
        </select>
        <button onClick={applyFilter}>Фильтр</button>
        <button onClick={clearFilter}>Сброс</button>
        <span>{filteredIncidents.length}</span>
      </div>

      <div className="cards-grid">
        {current.map(inc => (
          <div key={inc.id} className="card">
            <h3>Инцидент #{inc.id}</h3>
            <p><strong>Дата:</strong> {formatDate(inc.incidentDate)}</p>
            <p><strong>Отделение:</strong> {inc.branch}</p>
            <p><strong>Серьезность:</strong> {inc.severity}</p>
            <p><strong>Тип:</strong> {inc.type}</p>
            <p><strong>Источник:</strong> {inc.source}</p>
            <p><strong>Причина:</strong> {inc.cause}</p>
            <p><strong>Потери:</strong> {formatMoney(inc.financialLoss)}</p>
            <div className="card-actions">
              <button onClick={() => navigate(`/edit/${inc.id}`)}>Ред.</button>
              <button onClick={() => handleDelete(inc.id)}>Уд.</button>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
            <button key={n} onClick={() => setCurrentPage(n)} className={currentPage === n ? 'active' : ''}>{n}</button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;