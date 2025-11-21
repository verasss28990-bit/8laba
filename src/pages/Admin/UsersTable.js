import React, { useMemo, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Box,
  Typography,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import DeleteIcon from '@mui/icons-material/Delete';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { useAuth } from '../../hooks/useAuth';
import './AdminTables.css';

// Компонент для перетаскиваемой ячейки заголовка
const DraggableTableHeader = ({ header }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: header.column.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: 'move',
  };

  return (
    <TableCell
      ref={setNodeRef}
      style={{ 
        ...style, 
        width: header.getSize(),
        cursor: header.column.getCanSort() ? 'pointer' : 'move',
        backgroundColor: isDragging ? '#e3f2fd' : 'inherit',
        position: 'relative',
      }}
      className={isDragging ? 'dragging-header' : ''}
    >
      <Box 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          minHeight: '24px'
        }}
        {...attributes}
        {...listeners}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
          <DragIndicatorIcon 
            fontSize="small" 
            sx={{ 
              opacity: 0.3, 
              cursor: 'grab',
              '&:hover': { opacity: 0.7 }
            }} 
          />
          <Typography 
            variant="body2" 
            fontWeight="600"
            onClick={header.column.getToggleSortingHandler()}
            sx={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }}
          >
            {flexRender(header.column.columnDef.header, header.getContext())}
          </Typography>
        </Box>
        <Box>
          {{
            asc: '🔼',
            desc: '🔽',
          }[header.column.getIsSorted()] ?? null}
        </Box>
      </Box>
    </TableCell>
  );
};

const UsersTable = () => {
  const { allUsers, updateUserStatus, deleteUser, user: currentUser } = useAuth();
  const [sorting, setSorting] = useState([]);
  const [columnOrder, setColumnOrder] = useState(() => 
    ['id', 'firstName', 'lastName', 'email', 'role', 'status', 'registrationDate', 'actions']
  );
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {})
  );

  const columns = useMemo(() => [
    {
      accessorKey: 'id',
      header: 'ID',
      size: 80,
    },
    {
      accessorKey: 'firstName',
      header: 'Имя',
      size: 120,
    },
    {
      accessorKey: 'lastName',
      header: 'Фамилия',
      size: 120,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      size: 200,
    },
    {
      accessorKey: 'role',
      header: 'Роль',
      size: 100,
      cell: ({ getValue }) => (
        <Chip 
          label={getValue()} 
          color={getValue() === 'admin' ? 'secondary' : 'primary'}
          size="small"
        />
      ),
    },
    {
      accessorKey: 'status',
      header: 'Статус',
      size: 120,
      cell: ({ getValue }) => (
        <Chip 
          label={getValue() === 'active' ? 'Активен' : 'Заблокирован'} 
          color={getValue() === 'active' ? 'success' : 'error'}
          variant="outlined"
          size="small"
        />
      ),
    },
    {
      accessorKey: 'registrationDate',
      header: 'Дата регистрации',
      size: 150,
    },
    {
      id: 'actions',
      header: 'Действия',
      size: 150,
      cell: ({ row }) => {
        const user = row.original;
        const isCurrentUser = user.id === currentUser?.id;
        
        return (
          <Box className="table-actions">
            {!isCurrentUser && (
              <>
                <IconButton
                  size="small"
                  onClick={() => updateUserStatus(
                    user.id, 
                    user.status === 'active' ? 'blocked' : 'active'
                  )}
                  color={user.status === 'active' ? 'warning' : 'success'}
                >
                  {user.status === 'active' ? <BlockIcon /> : <CheckCircleIcon />}
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => {
                    if (window.confirm(`Удалить пользователя ${user.firstName} ${user.lastName}?`)) {
                      deleteUser(user.id);
                    }
                  }}
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </>
            )}
            {isCurrentUser && (
              <Typography variant="caption" color="textSecondary">
                Текущий пользователь
              </Typography>
            )}
          </Box>
        );
      },
    },
  ], [currentUser, updateUserStatus, deleteUser]);

  const table = useReactTable({
    data: allUsers,
    columns,
    state: {
      sorting,
      columnOrder,
    },
    onSortingChange: setSorting,
    onColumnOrderChange: setColumnOrder,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    debugTable: true,
  });

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (active && over && active.id !== over.id) {
      setColumnOrder((columnOrder) => {
        const oldIndex = columnOrder.indexOf(active.id);
        const newIndex = columnOrder.indexOf(over.id);
        
        return arrayMove(columnOrder, oldIndex, newIndex);
      });
    }
  };

  return (
    <Box className="table-container">
      <Typography variant="h6" gutterBottom>
        Управление пользователями ({allUsers.length})
        <Typography variant="caption" display="block" color="textSecondary" sx={{ mt: 0.5 }}>
          🔸 Перетаскивайте заголовки колонок для изменения порядка
        </Typography>
      </Typography>
      
      <Paper 
        className={`table-paper ${isMobile ? 'mobile-table' : ''}`}
        sx={{ overflow: 'auto' }}
      >
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <Table className="admin-table">
            <TableHead>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  <SortableContext 
                    items={columnOrder} 
                    strategy={horizontalListSortingStrategy}
                  >
                    {headerGroup.headers
                      .sort((a, b) => {
                        const aIndex = columnOrder.indexOf(a.id);
                        const bIndex = columnOrder.indexOf(b.id);
                        return aIndex - bIndex;
                      })
                      .map(header => (
                      <DraggableTableHeader key={header.id} header={header} />
                    ))}
                  </SortableContext>
                </TableRow>
              ))}
            </TableHead>
            <TableBody>
              {table.getRowModel().rows.map(row => (
                <TableRow key={row.id} hover>
                  {row.getVisibleCells()
                    .sort((a, b) => {
                      const aIndex = columnOrder.indexOf(a.column.id);
                      const bIndex = columnOrder.indexOf(b.column.id);
                      return aIndex - bIndex;
                    })
                    .map(cell => (
                    <TableCell key={cell.id} style={{ width: cell.column.getSize() }}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DndContext>
      </Paper>
    </Box>
  );
};

export default UsersTable;