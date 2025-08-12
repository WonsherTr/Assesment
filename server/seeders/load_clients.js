// JavaScript file that load the information of the clients to the Data Base

import fs from "fs"; // Allows read wathever file
import path from "path"; // Import the actual path
import csv from "csv-parser" // Library that allows read CSV files
import { pool } from "../connection.js";
import { parseNull } from "./run_seeders.js";
import { parseNull, dataPath } from './utils.js';
import { pool } from '../connection.js';

export const loadClientsToDataBase = function(){
    const route = path.resolve("backend/server/data/01-clients.csv");
    const clients = [];
    return new Promise ((resolve, reject) => {
        fs.createReadStream(route)
            .pipe(csv({
                mapHeaders: ( {header} ) => header.replace("\ufeff", "")
            }))
            
            .on("data", (column) => {
                clients.push([
                    parseNull(column.full_name),
                    parseNull(column.identification),
                    parseNull(column.house_address),
                    parseNull(column.phone),
                    parseNull(column.email)
                ]);
            })
            .on("end", async () => {
                try{
                    const sql = "INSERT INTO clients (full_name,identification,house_address,phone,email) VALUES ?";
                    const [result] = await pool.query(sql, [clients]);
                    console.log(`${result.affectedRows} clients inserted ✅`);
                    resolve();
                }catch(error){
                    console.error("Error with insert clients to database ⚠️:", error.message);
                    reject(error);
                };
            })
            .on("error", (err) => {
                console.error("Error to find the .CSV file of the clients ⚠️:", err.message);
                reject(err);
            });
    });
};