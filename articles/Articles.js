import { Sequelize } from "sequelize";
import { connection } from '../database/database.js';
import { Category } from "../categories/Category.js"; //to build a relationship

export const Article = connection.define('artigles',{
    title:{
        type: Sequelize.STRING,
        allowNull: false
    },
    slug:{
        type:Sequelize.STRING,
        allowNull: false
    },
    body:{
        type:Sequelize.TEXT
    }
})


Category.hasMany(Article)
// an Category has many articles
Article.belongsTo(Category);
/* an article belongs to Category */

//Article.sync({force: true})