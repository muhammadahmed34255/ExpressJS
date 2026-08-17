import e from "express";
import pool from "../db.js";

export const createUser = async (req, res) => {
   try{
    const { name, email, password} = req.body;
   

   const result = await pool.query(
    `INSERT INTO users (name, email, password)
    VALUES ($1, $2, $3)
    RETURNING *`,
    [name, email, password]
   );

   res.status(201).json({
    message: "User created",
    user: result.rows[0]
   });

}

catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }

};


export const getUsers = async (req, res,next)=> {
   try{
    const result = await pool.query(
        "SELECT * FROM userss"
    );

    res.status(200).json({
        users: result.rows
    });
   }
   catch (error) {
     next(error)
   }
}


export const getUser = async (req, res) => {
    try{
        const  { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM users WHERE id = $1",
            [id]

        );

        res.status(200).json({
            user: result.rows[0]
        })
    }

    catch (error) {
        console.error(error);
        
        
        res.status(500).json({
            message: "Something went wrong"
        })
    }
}


export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password } = req.body;

        const result = await pool.query(
            `UPDATE users
             SET name = COALESCE($1, name),
                 email = COALESCE($2, email),
                 password = COALESCE($3, password)
             WHERE id = $4
             RETURNING *`,
            [name, email, password, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated",
            user: result.rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Something went wrong"
        });
    }
};


export const deleteUser = async (req, res) => {
    try{
        const {id} = req.params;
        const result = await pool.query(
            "DELETE FROM users WHERE id = $1 RETURNING *",
            [id]
        );

        if(result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted",
            user: result.rows[0]
        })
    }

    catch (error) {
        console.error(error);

        res.status(500).json({
            message: "SOMETHING WENT WRONG"
        })
    }
}