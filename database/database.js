import { Sequelize } from "sequelize";

export const connection = new Sequelize('devPress', 'root', '1234',{
    host: 'localhost',
    dialect: 'mysql'
});