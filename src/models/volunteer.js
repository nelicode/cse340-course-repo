import db from './db.js';

const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO volunteer (user_id, project_id) 
        VALUES ($1, $2) 
        ON CONFLICT DO NOTHING;
    `;
    await db.query(query, [userId, projectId]);
};

const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM volunteer 
        WHERE user_id = $1 AND project_id = $2;
    `;
    await db.query(query, [userId, projectId]);
};

const getProjectsByUser = async (userId) => {
    const query = `
        SELECT sp.* 
        FROM service_project sp
        JOIN volunteer v ON sp.project_id = v.project_id
        WHERE v.user_id = $1
        ORDER BY sp.date ASC;
    `;
    const result = await db.query(query, [userId]);
    return result.rows;
};

const checkIfVolunteer = async (userId, projectId) => {
    const query = `
        SELECT * FROM volunteer 
        WHERE user_id = $1 AND project_id = $2;
    `;
    const result = await db.query(query, [userId, projectId]);
    return result.rows.length > 0;
};

export { addVolunteer, removeVolunteer, getProjectsByUser, checkIfVolunteer };