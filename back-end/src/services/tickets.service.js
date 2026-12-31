const pool = require("../database");
const AppError = require("../errors/AppError");

function mapTicket(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    priority: row.priority,
    status: row.status,
    createdAt:
      row.createdAt instanceof Date
        ? row.createdAt.toISOString()
        : row.createdAt,
    requester: row.requester,
  };
}

async function listTickets() {
  try {
    const [rows] = await pool.query(`
      SELECT id, title, description, category, priority, status,
             created_at AS createdAt, requester
      FROM tickets
      ORDER BY id ASC
    `);
    return rows.map(mapTicket);
  } catch (error) {
    console.error("Erro ao listar tickets no banco:", error);
    throw new AppError("Erro interno do servidor", 500);
  }
}

async function getTicketById(id) {
  try {
    const [rows] = await pool.query(
      `
        SELECT id, title, description, category, priority, status,
               created_at AS createdAt, requester
        FROM tickets
        WHERE id = ?
      `,
      [id],
    );
    return rows[0] ? mapTicket(rows[0]) : undefined;
  } catch (error) {
    console.error("Erro ao buscar ticket no banco:", error);
    throw new AppError("Erro interno do servidor", 500);
  }
}

async function createTicket(data) {
  try {
    const [result] = await pool.execute(
      `
        INSERT INTO tickets (
          title, description, category, priority, status,
          created_at, requester
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        data.title,
        data.description,
        data.category,
        data.priority,
        data.status,
        data.createdAt,
        data.requester,
      ],
    );

    const ticket = await getTicketById(result.insertId);
    return ticket;
  } catch (error) {
    console.error("Erro ao criar ticket no banco:", error);
    throw new AppError("Erro interno do servidor", 500);
  }
}

function updateStatus() {
  throw new AppError("Atualização de status ainda não disponível", 501);
}

function deleteTicket() {
  throw new AppError("Exclusão ainda não disponível", 501);
}

module.exports = {
  listTickets,
  getTicketById,
  createTicket,
  updateStatus,
  deleteTicket,
};
