// pages/Orders.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Orders.css';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Erro ao carregar pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'entregue': 'status-delivered',
      'enviado': 'status-shipped',
      'processando': 'status-processing',
      'cancelado': 'status-cancelled'
    };
    return colors[status] || 'status-default';
  };

  if (loading) return <div className="loading">Carregando histórico...</div>;

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h1>🏁 Meus Pedidos</h1>
        <p>Histórico de conquistas no grid</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏎️</div>
          <h3>Nenhum pedido ainda</h3>
          <p>Que tal dar uma volta no nosso <a href="/store">grid de produtos</a>?</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <span className="order-number">Pedido #{order.id}</span>
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <span className={`order-status ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-items">
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item">
                    <img src={item.image} alt={item.name} className="item-image" />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Qtd: {item.quantity}</p>
                    </div>
                    <span className="item-price">R$ {item.price}</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <span>Total</span>
                  <strong>R$ {order.total}</strong>
                </div>
                <button className="btn-details">Ver Detalhes</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;