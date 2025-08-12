import fs from "fs";
import path from "path";
import csv from "csv-parser"
import { pool } from "../connection.js";
import { parseNull } from "./run_seeders.js";

export const loadTransactionsToDataBase = function(){
    const route = path.resolve("backend/server/data/02-transactions.csv");
    const transactions = [];
    return new Promise ((resolve, reject) => {
        fs.createReadStream(route)
            .pipe(csv({
                mapHeaders: ( {header} ) => header.replace("\ufeff", "")
            }))
            
            .on("data", (column) => {
                transactions.push([
                    parseNull(column.id),
                    parseNull(column.id_client),
                    parseNull(column.amount),
                    parseNull(column.trans_status),
                    parseNull(column.trans_type),
                    parseNull(column.date_time)
                ]);
            })
            .on("end", async () => {
                try{
                    const sql = "INSERT INTO transactions (id,id_client,amount,trans_status,trans_type,date_time) VALUES ?";
                    const [result] = await pool.query(sql, [transactions]);
                    console.log(`${result.affectedRows} transactions inserted ✅`);
                    resolve();
                }catch(error){
                    console.error("Error with insert transactions to database ⚠️:", error.message);
                    reject(error);
                };
            })
            .on("error", (err) => {
                console.error("Error to find the .CSV file of the transactions ⚠️:", err.message);
                reject(err);
            });
    });
};