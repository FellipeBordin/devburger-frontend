import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

import { useEffect, useState } from 'react';
import { api } from '../../../services/api.js';

import { Row } from './row.jsx';
import { Filter, FilterOptions } from './styles.js';
import { orderStatusOptions } from './orderStatus.js';

export function Orders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [activeStatus, setActiveStatus] = useState(0);

  // Carrega pedidos
  useEffect(() => {
    async function loadOrders() {
      const { data } = await api.get('orders');
      setOrders(data);
    }

    loadOrders();
  }, []);

  // Aplica filtro SEMPRE que orders ou activeStatus mudar
  useEffect(() => {
    if (activeStatus === 0) {
      setFilteredOrders(orders);
      return;
    }

    const status = orderStatusOptions.find(
      (item) => item.id === activeStatus
    );

    if (!status) {
      setFilteredOrders(orders);
      return;
    }

    setFilteredOrders(
      orders.filter(order => order.status === status.value)
    );
  }, [orders, activeStatus]);

  function createData(order) {
    return {
      name: order.user.name,
      orderId: order._id,
      date: order.createdAt,
      status: order.status,
      products: order.products,
    };
  }

  // Apenas muda o estado ativo
  function handleStatus(status) {
    setActiveStatus(status.id);
  }

  const rows = filteredOrders.map(createData);

  return (
    <>
      <Filter>
        {orderStatusOptions.map((status) => (
          <FilterOptions
            key={status.id}
            onClick={() => handleStatus(status)}
            $isActiveStatus={activeStatus === status.id}
          >
            {status.label}
          </FilterOptions>
        ))}
      </Filter>

      <TableContainer component={Paper}>
        <Table aria-label="collapsible table">
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>Pedido</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Data do pedido</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <Row
                key={row.orderId}
                row={row}
                orders={orders}
                setOrders={setOrders}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
