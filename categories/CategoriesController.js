import bodyParser from "body-parser";
import express from "express";
import pkg from 'slugify'
import { Category } from "./Category.js";
export const routerCategories = express.Router();
;
const slugify = pkg;


routerCategories.get('/categories', (req, res) =>{
    res.send('routes the categories')
})

routerCategories.get('/admin/categories/new', (req, res) =>{
    res.render('admin/categories/new')
})

routerCategories.post('/categories/save', (req, res) =>{
    const { title } = req.body;

    if(title){
        Category.create({
            title: title,
            slug: slugify(title) //deixa a string sem separação para a url
        }).then(() =>{
            res.redirect('/')
        })
    }else{
        res.redirect('/admin/categories/new');
    }
})