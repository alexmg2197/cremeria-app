import {React, useState} from "react";
import DataTable from 'react-data-table-component';

const datos = [
    { id: 1, nombre: 'Juan', correo: 'juan@example.com' },
    { id: 2, nombre: 'María', correo: 'maria@example.com' },
    { id: 3, nombre: 'Pedro', correo: 'pedro@example.com' },
  ];
  
  const columnas = [
    {
      name: 'ID',
      selector: row => row.id,
      sortable: true,
      grow: 0.3,
    },
    {
      name: 'Nombre',
      selector: row => row.nombre,
      sortable: true,
    },
    {
      name: 'Correo',
      selector: row => row.correo,
      sortable: true,
    },
    {
      name: 'Acciones',
      cell: row => (
        <div className="flex gap-2">
          <button
            onClick={() => alert(`Editando ${row.nombre}`)}
            className="px-3 py-1 rounded bg-[color:var(--color-secondary)] text-white text-sm hover:bg-[color:var(--color-primary)] transition"
          >
            Editar
          </button>
          <button
            onClick={() => alert(`Eliminando ${row.nombre}`)}
            className="px-3 py-1 rounded bg-[color:var(--color-accent)] text-[color:var(--color-darkText)] text-sm hover:bg-yellow-700 transition"
          >
            Eliminar
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

const Productos = () => {

    const [filtro, setFiltro] = useState('');
    const datosFiltrados = datos.filter(item =>
        item.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
        item.correo.toLowerCase().includes(filtro.toLowerCase())
    );

    const agregarNuevo = () => {
        alert('Aquí puedes abrir un modal o formulario para agregar nuevo registro');
    };
    return(
        <div className="min-h-max bg-[color:var(--color-background)] ">
            <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-[color:var(--color-darkText)]"><i className="icon-[noto--jar]" /> Lista de Usuarios</h2>
        
                    <button
                    onClick={agregarNuevo}
                    className="mt-4 md:mt-0 px-5 py-2 rounded-xl bg-[color:var(--color-primary)] text-white font-medium shadow hover:bg-[color:var(--color-secondary)] transition"
                    >
                    ➕ Agregar nuevo
                    </button>
                </div>
        
                <div className="mb-4">
                    <input
                    type="text"
                    placeholder="Buscar por nombre o correo..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[color:var(--color-secondary)]"
                    value={filtro}
                    onChange={e => setFiltro(e.target.value)}
                    />
                </div>
        
                <DataTable
                    columns={columnas}
                    data={datosFiltrados}
                    pagination
                    highlightOnHover
                    striped
                    responsive
                    customStyles={{
                    headCells: {
                        style: {
                        backgroundColor: '#F6F1E9',
                        color: 'var(--color-darkText)',
                        fontWeight: '600',
                        },
                    },
                    rows: {
                        style: {
                        minHeight: '58px',
                        },
                    },
                    }}
                />
            </div>
        </div>
    )
};

export default Productos;