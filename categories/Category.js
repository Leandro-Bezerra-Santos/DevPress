import { Sequelize } from "sequelize";
import { connection } from '../database/database.js';

export const Category = connection.define('category', {
    title:{
        type:Sequelize.STRING,
        allowNull: false
    }, slug:{
        type: Sequelize.STRING,
        allowNull: false
    }
})

//Category.sync({force: true});