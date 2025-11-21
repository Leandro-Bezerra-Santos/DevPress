import bodyParser from 'body-parser';
import express from 'express';
import { connection } from './database/database.js';
import { routerCategories } from './categories/CategoriesController.js';
import { routerArticles } from './articles/ArticlesController.js';

import { Article } from './articles/Articles.js';
import { Category } from './categories/Category.js';

const categoriesController =  routerCategories;
const articlesController = routerArticles;

const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({extended: false}))
app.use(bodyParser.json())
app.use(express.static('public'))

//Database

connection.authenticate()
.then( () => {
    console.log("Conection sucess ✅ ")
}).catch(err =>{
    console.log(err)
})

//ROUTES

app.use('/', categoriesController);

app.use('/', articlesController);

app.get('/', (req, res) =>{
    res.render('index.ejs')
});

app.listen(8080, () => {
    console.log(`Server running in port:8080`)
})